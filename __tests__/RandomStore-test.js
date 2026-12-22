import AsyncStorage from '@react-native-community/async-storage';
import { _storeData, _retrieveData, _clearData } from '../src/components/RandomStore';

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('RandomStore', () => {
  it('returns null when storage is empty', async () => {
    const result = await _retrieveData();
    expect(result).toBeNull();
  });

  it('stores and appends items in sustenance key', async () => {
    await _storeData({ food: 'Burger', drink: 'Juice' });
    const first = JSON.parse(await _retrieveData());
    expect(first).toEqual([{ food: 'Burger', drink: 'Juice' }]);

    await _storeData({ food: 'Pasta', drink: 'Soda' });
    const second = JSON.parse(await _retrieveData());
    expect(second).toEqual([
      { food: 'Burger', drink: 'Juice' },
      { food: 'Pasta', drink: 'Soda' },
    ]);
  });

  it('clears stored items', async () => {
    await _storeData({ food: 'Sushi', drink: 'Tea' });
    await _clearData();
    expect(await _retrieveData()).toBeNull();
  });
});
