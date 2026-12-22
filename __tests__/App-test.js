import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { Text, TextInput, TouchableOpacity, Modal } from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import App from '../App';

const flushMicrotasks = async () => {
  for (let i = 0; i < 10; i++) {
    await Promise.resolve();
  }
};

beforeEach(async () => {
  jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
  await AsyncStorage.clear();
});

afterEach(() => {
  jest.useRealTimers();
});

describe('App', () => {
  it('renders splash screen initially and transitions to Randomizer after 2 seconds', async () => {
    let tree;
    await act(async () => {
      tree = ReactTestRenderer.create(<App />);
    });

    const splashText = tree.root.findByType(Text);
    expect(splashText.props.children).toBe('Loading...');

    await act(async () => {
      jest.advanceTimersByTime(2000);
      await flushMicrotasks();
    });

    const inputs = tree.root.findAllByType(TextInput);
    expect(inputs.length).toBe(2);
    expect(inputs[0].props.value).toBe('No Data');
    expect(inputs[1].props.value).toBe('No Data');

    await act(async () => {
      tree.unmount();
    });
  });

  it('adds custom food and drink via Add modal and randomizes stored items', async () => {
    let tree;
    await act(async () => {
      tree = ReactTestRenderer.create(<App />);
    });

    await act(async () => {
      jest.advanceTimersByTime(2000);
      await flushMicrotasks();
    });

    const modal = tree.root.findByType(Modal);
    expect(modal.props.visible).toBe(false);

    const openModalButton = tree.root.findAllByType(TouchableOpacity)[0];
    await act(async () => {
      openModalButton.props.onPress();
    });
    expect(tree.root.findByType(Modal).props.visible).toBe(true);

    const modalInputs = tree.root.findByType(Modal).findAllByType(TextInput);
    const modalTouchables = tree.root.findByType(Modal).findAllByType(TouchableOpacity);
    const closeButton = modalTouchables[0];
    const addButton = modalTouchables[1];

    await act(async () => {
      modalInputs[0].props.onChangeText('Pizza');
      modalInputs[1].props.onChangeText('Cola');
    });
    await act(async () => {
      addButton.props.onPress();
      await flushMicrotasks();
    });

    await act(async () => {
      modalInputs[0].props.onChangeText('Tacos');
      modalInputs[1].props.onChangeText('Water');
    });
    await act(async () => {
      addButton.props.onPress();
      await flushMicrotasks();
    });

    const stored = JSON.parse(await AsyncStorage.getItem('sustenance'));
    expect(stored).toEqual([
      { food: 'Pizza', drink: 'Cola' },
      { food: 'Tacos', drink: 'Water' },
    ]);

    await act(async () => {
      closeButton.props.onPress();
    });
    expect(tree.root.findByType(Modal).props.visible).toBe(false);

    const diceButton = tree.root.findAllByType(TouchableOpacity).slice(-1)[0];
    await act(async () => {
      await diceButton.props.onPress();
      await flushMicrotasks();
    });

    const mainInputs = tree.root
      .findAllByType(TextInput)
      .filter(input => input.props.editable === false);
    expect(['Pizza', 'Tacos']).toContain(mainInputs[0].props.value);
    expect(['Cola', 'Water']).toContain(mainInputs[1].props.value);

    await act(async () => {
      tree.unmount();
    });
  });

  it('keeps No Data when randomizing with empty storage', async () => {
    let tree;
    await act(async () => {
      tree = ReactTestRenderer.create(<App />);
    });

    await act(async () => {
      jest.advanceTimersByTime(2000);
      await flushMicrotasks();
    });

    const diceButton = tree.root.findAllByType(TouchableOpacity).slice(-1)[0];
    await act(async () => {
      await diceButton.props.onPress();
      await flushMicrotasks();
    });

    const mainInputs = tree.root
      .findAllByType(TextInput)
      .filter(input => input.props.editable === false);
    expect(mainInputs[0].props.value).toBe('No Data');
    expect(mainInputs[1].props.value).toBe('No Data');

    await act(async () => {
      tree.unmount();
    });
  });
});
