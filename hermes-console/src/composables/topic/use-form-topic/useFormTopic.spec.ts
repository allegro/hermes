import { afterEach, expect } from 'vitest';
import { createTestingPiniaWithState } from '@/dummy/store';
import {
  dummyAckModes,
  dummyContentTypes,
  dummyOwnerSources,
  dummyRetentionUnits,
  dummyTopicForm,
  dummyTopicFormValidator,
} from '@/dummy/topic-form';
import { dummyTopic } from '@/dummy/topic';
import { fetchOwnerSourcesHandler } from '@/mocks/handlers';
import {
  initializeFullyFilledForm,
  useFormTopic,
} from '@/composables/topic/use-form-topic/useFormTopic';
import { ref } from 'vue';
import { setActivePinia } from 'pinia';
import { setupServer } from 'msw/node';
import { waitFor } from '@testing-library/vue';
import type { TopicForm } from '@/composables/topic/use-form-topic/types';

describe('useFormTopic', () => {
  const server = setupServer(fetchOwnerSourcesHandler(dummyOwnerSources));

  beforeEach(() => {
    setActivePinia(createTestingPiniaWithState());
  });

  afterEach(() => {
    server.resetHandlers();
  });

  it('should return form and validators', async () => {
    //given
    server.listen();

    // when
    const { form, validators } = useFormTopic();

    // then
    expect(JSON.stringify(form.value)).toMatchObject(
      JSON.stringify(dummyTopicForm),
    );
    expect(JSON.stringify(validators)).toMatchObject(
      JSON.stringify(dummyTopicFormValidator),
    );
  });

  it('should return dataSources', async () => {
    //given
    server.listen();

    // when
    const { dataSources } = useFormTopic();

    // then
    await waitFor(() => {
      expect(JSON.stringify(dataSources.contentTypes)).toMatchObject(
        JSON.stringify(dummyContentTypes),
      );
      expect(JSON.stringify(dataSources.ackModes)).toMatchObject(
        JSON.stringify(dummyAckModes),
      );
      expect(JSON.stringify(dataSources.retentionUnits)).toMatchObject(
        JSON.stringify(dummyRetentionUnits),
      );
      expect(JSON.stringify(dataSources.ownerSources.value)).toMatchObject(
        JSON.stringify(
          dummyOwnerSources
            .filter((source) => !source.deprecated)
            .map((source) => {
              return { title: source.name, value: source };
            }),
        ),
      );
    });
  });

  it.each([
    { enabled: true, retentionTime: null },
    { enabled: false, retentionTime: null },
    { enabled: true, retentionTime: undefined },
  ])(
    'should initialize edit form from topic with missing offlineStorage.retentionTime %o',
    (offlineStorage) => {
      // given
      const form = ref<TopicForm>(dummyTopicForm);
      const topic = { ...dummyTopic, offlineStorage } as any;

      // when
      initializeFullyFilledForm(form, topic);

      // then
      expect(form.value.offlineStorage).toEqual({
        enabled: offlineStorage.enabled,
        retentionTime: {
          retentionUnit: 'DAYS',
          infinite: false,
          duration: null,
        },
      });
    },
  );

  it('should initialize edit form from topic with missing offlineStorage', () => {
    // given
    const form = ref<TopicForm>(dummyTopicForm);
    const topic = { ...dummyTopic, offlineStorage: null } as any;

    // when
    initializeFullyFilledForm(form, topic);

    // then
    expect(form.value.offlineStorage).toEqual({
      enabled: false,
      retentionTime: {
        retentionUnit: 'DAYS',
        infinite: false,
        duration: null,
      },
    });
  });

  it('should initialize edit form with existing offline retention unchanged', () => {
    // given
    const form = ref<TopicForm>(dummyTopicForm);
    const topic = {
      ...dummyTopic,
      offlineStorage: {
        enabled: false,
        retentionTime: { duration: 60, infinite: false },
      },
    };

    // when
    initializeFullyFilledForm(form, topic);

    // then
    expect(form.value.offlineStorage).toEqual({
      enabled: false,
      retentionTime: { retentionUnit: 'DAYS', infinite: false, duration: 60 },
    });
  });
});
