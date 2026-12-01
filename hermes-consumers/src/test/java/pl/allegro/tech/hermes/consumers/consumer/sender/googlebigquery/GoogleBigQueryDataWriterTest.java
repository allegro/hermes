package pl.allegro.tech.hermes.consumers.consumer.sender.googlebigquery;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertThrows;
import static org.junit.Assert.assertTrue;

import com.google.api.core.ApiFuture;
import com.google.cloud.bigquery.storage.v1.AppendRowsResponse;
import com.google.cloud.bigquery.storage.v1.Exceptions;
import java.util.concurrent.CompletableFuture;
import org.junit.Test;
import pl.allegro.tech.hermes.consumers.consumer.sender.MessageSendingResult;

public class GoogleBigQueryDataWriterTest {

  @Test
  public void shouldRethrowUnknownFieldExceptionSoThatWriterCanBeReset() throws Exception {
    // given
    RuntimeException failure = new Exceptions.DataHasUnknownFieldException("userToken");
    TestWriter writer = new TestWriter(failure);
    CompletableFuture<MessageSendingResult> resultFuture = new CompletableFuture<>();

    // when
    Exceptions.DataHasUnknownFieldException thrown =
        assertThrows(
            Exceptions.DataHasUnknownFieldException.class,
            () -> writer.publish("message", resultFuture));

    // then
    assertEquals(failure, thrown);
    assertFalse(resultFuture.isDone());
  }

  @Test
  public void shouldCompleteFutureWithFailureForOtherExceptions() throws Exception {
    // given
    TestWriter writer = new TestWriter(new IllegalStateException("boom"));
    CompletableFuture<MessageSendingResult> resultFuture = new CompletableFuture<>();

    // when
    writer.publish("message", resultFuture);

    // then
    assertTrue(resultFuture.isDone());
    assertEquals(500, resultFuture.get().getStatusCode());
  }

  private static class TestWriter
      extends GoogleBigQueryDataWriter<
          String, AutoCloseable, GoogleBigQueryStreamWriterFactory<AutoCloseable>> {

    private final RuntimeException failure;

    TestWriter(RuntimeException failure) {
      super("stream", streamName -> () -> {});
      this.failure = failure;
    }

    @Override
    protected ApiFuture<AppendRowsResponse> append(String message) {
      throw failure;
    }

    @Override
    protected String getWriterId() {
      return "test-writer";
    }

    @Override
    protected String getStreamName() {
      return "stream";
    }
  }
}
