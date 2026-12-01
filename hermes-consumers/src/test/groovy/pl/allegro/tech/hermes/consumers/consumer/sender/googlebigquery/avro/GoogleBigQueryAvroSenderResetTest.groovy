package pl.allegro.tech.hermes.consumers.consumer.sender.googlebigquery.avro

import com.google.api.core.ApiFutures
import com.google.cloud.bigquery.storage.v1.AppendRowsResponse
import com.google.cloud.bigquery.storage.v1.Exceptions
import com.google.cloud.bigquery.storage.v1.SchemaAwareStreamWriter
import org.apache.avro.generic.GenericRecord
import pl.allegro.tech.hermes.api.*
import pl.allegro.tech.hermes.api.subscription.metrics.SubscriptionMetricsConfig
import pl.allegro.tech.hermes.consumers.consumer.Message
import pl.allegro.tech.hermes.consumers.consumer.sender.MessageSendingResult
import spock.lang.Specification

import java.util.concurrent.CompletableFuture

class GoogleBigQueryAvroSenderResetTest extends Specification {

    GoogleBigQueryAvroMessageTransformer transformer = Mock(GoogleBigQueryAvroMessageTransformer)
    GoogleBigQueryAvroStreamWriterFactory factory = Mock(GoogleBigQueryAvroStreamWriterFactory)
    SchemaAwareStreamWriter<GenericRecord> staleWriter = Mock(SchemaAwareStreamWriter)
    SchemaAwareStreamWriter<GenericRecord> freshWriter = Mock(SchemaAwareStreamWriter)
    Message message = Mock(Message)

    def setup() {
        transformer.fromHermesMessage(message) >> Mock(GenericRecord)
        message.getPublishingTimestamp() >> 1754956797014L
    }

    def 'should reset writer and send next message through the fresh one when data has unknown field'() {
        given:
        GoogleBigQueryAvroSender sender = new GoogleBigQueryAvroSender(transformer, subscription(), factory)
        CompletableFuture<MessageSendingResult> failedFuture = new CompletableFuture<>()
        CompletableFuture<MessageSendingResult> retriedFuture = new CompletableFuture<>()

        when:
        sender.send(message, failedFuture)
        sender.send(message, retriedFuture)

        then:
        2 * factory.getWriterForStream(_) >>> [staleWriter, freshWriter]
        1 * staleWriter.append(_) >> { throw new Exceptions.DataHasUnknownFieldException("userToken") }
        1 * staleWriter.close()
        1 * freshWriter.append(_) >> ApiFutures.immediateFuture(AppendRowsResponse.getDefaultInstance())
        0 * freshWriter.close()

        and:
        failedFuture.isDone()
        !failedFuture.get().succeeded()
        retriedFuture.isDone()
        retriedFuture.get().succeeded()
    }

    def 'should not reset writer when append fails with other exception'() {
        given:
        GoogleBigQueryAvroSender sender = new GoogleBigQueryAvroSender(transformer, subscription(), factory)
        CompletableFuture<MessageSendingResult> resultFuture = new CompletableFuture<>()

        when:
        sender.send(message, resultFuture)

        then:
        1 * factory.getWriterForStream(_) >> staleWriter
        1 * staleWriter.append(_) >> { throw new IllegalStateException("boom") }
        0 * staleWriter.close()

        and:
        resultFuture.isDone()
        !resultFuture.get().succeeded()
        resultFuture.get().getStatusCode() == 500
    }

    private static Subscription subscription() {
        Subscription.create("pl.allegro.group.topicname",
                "subscription",
                EndpointAddress.of("googlebigquery://projects/project/datasets/dataset/tables/table"),
                Subscription.State.PENDING,
                "test",
                Map.of(),
                false,
                null,
                null,
                null,
                ContentType.AVRO,
                DeliveryType.SERIAL,
                [],
                SubscriptionMode.ANYCAST,
                [],
                null,
                null,
                false,
                false,
                0,
                false,
                false,
                SubscriptionMetricsConfig.DISABLED
        )
    }
}
