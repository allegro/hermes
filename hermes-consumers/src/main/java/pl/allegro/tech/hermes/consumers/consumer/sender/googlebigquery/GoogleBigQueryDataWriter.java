package pl.allegro.tech.hermes.consumers.consumer.sender.googlebigquery;

import com.google.api.core.ApiFuture;
import com.google.api.core.ApiFutures;
import com.google.cloud.bigquery.storage.v1.AppendRowsResponse;
import com.google.cloud.bigquery.storage.v1.Exceptions;
import com.google.common.util.concurrent.MoreExecutors;
import com.google.protobuf.Descriptors;
import java.io.IOException;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import pl.allegro.tech.hermes.consumers.consumer.sender.MessageSendingResult;
import pl.allegro.tech.hermes.consumers.consumer.sender.SenderClient;

public abstract class GoogleBigQueryDataWriter<
        T, S extends AutoCloseable, F extends GoogleBigQueryStreamWriterFactory<S>>
    implements SenderClient<T> {

  private static final Logger logger = LoggerFactory.getLogger(GoogleBigQueryDataWriter.class);

  protected final S streamWriter;

  public GoogleBigQueryDataWriter(String streamName, F factory) {
    streamWriter = factory.getWriterForStream(streamName);
  }

  protected abstract ApiFuture<AppendRowsResponse> append(T message)
      throws Descriptors.DescriptorValidationException, IOException;

  protected abstract String getWriterId();

  protected abstract String getStreamName();

  @Override
  public void publish(T message, CompletableFuture<MessageSendingResult> resultFuture)
      throws Descriptors.DescriptorValidationException, IOException {
    try {
      ApiFuture<AppendRowsResponse> appendFuture = append(message);
      ApiFutures.addCallback(
          appendFuture,
          new GoogleBigQueryAppendCompleteCallback(resultFuture),
          MoreExecutors.directExecutor());
    } catch (Exceptions.AppendSerializationError e) {
      logger.warn(
          "Writer {} has failed because of errors: \n{}",
          getWriterId(),
          e.getRowIndexToErrorMessage().entrySet().stream()
              .map(entry -> String.format("\t row %d: %s", entry.getKey(), entry.getValue()))
              .collect(Collectors.joining("\n")),
          e);
      int statusCode = GoogleBigQueryAppendCompleteCallback.mapToErrorHttpStatus(e);
      resultFuture.complete(
          MessageSendingResult.failedResult(statusCode, new GoogleBigQueryFailedAppendException(e)));
    } catch (Exceptions.DataHasUnknownFieldException e) {
      logger.warn(
          "Writer {} has failed to append rows to stream {} because of unknown field: {}",
          getWriterId(),
          getStreamName(),
          e.getMessage(),
          e);
      throw e;
    } catch (Exception e) {
      logger.warn(
          "Writer {} has failed to append rows to stream {} because of {}",
          getWriterId(),
          getStreamName(),
          e.getMessage(),
          e);
      Integer statusCode = GoogleBigQueryAppendCompleteCallback.mapToErrorHttpStatus(e);
      resultFuture.complete(MessageSendingResult.failedResult(statusCode, e));
    }
  }

  @Override
  public void shutdown() {
    try {
      logger.info("Closing stream writer of id {} and name {}", getWriterId(), getStreamName());
      streamWriter.close();
    } catch (Exception e) {
      logger.error(
          "Error during closing stream writer of id {} and name {}",
          getWriterId(),
          getStreamName());
    }
  }
}
