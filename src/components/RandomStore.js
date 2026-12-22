import AsyncStorage from '@react-native-community/async-storage';

const DEFAULT_PRESETS = [
  { food: 'Pizza', drink: 'Monster' },
  { food: 'Hamburger', drink: 'Øl' },
  { food: 'Lasagne', drink: 'Coca Cola' },
  { food: 'Pasta Bolognese', drink: 'Fanta' },
  { food: 'Toast', drink: 'Tonic' },
  { food: 'Carbonara', drink: 'Rød vin' },
  { food: 'Pizza', drink: 'Øl' },
];

const _initializePresets = async () => {
  try {
    const seeded = await AsyncStorage.getItem('presets_seeded');
    if (seeded !== null) {
      return;
    }
    const existingRaw = await AsyncStorage.getItem('sustenance');
    const existing = existingRaw !== null ? JSON.parse(existingRaw) : [];
    const merged = [...DEFAULT_PRESETS, ...existing];
    await AsyncStorage.setItem('sustenance', JSON.stringify(merged));
    await AsyncStorage.setItem('presets_seeded', 'true');
  } catch (error) {
    console.log(error);
  }
};

const _storeData = async (sus) => {
  try {
    if (await _retrieveData() !== null) {
      const result = JSON.parse(await _retrieveData());
      result.push(sus);
      await AsyncStorage.setItem('sustenance', JSON.stringify(result));
    } else {
      const data = [];
      data.push(sus)
      await AsyncStorage.setItem('sustenance', JSON.stringify(data));
    }
  } catch (error) {
    console.log(error);
  }
}

const _clearData = async () => await AsyncStorage.clear();

const _retrieveData = async () => {
  try {
    const value = await AsyncStorage.getItem('sustenance');
    if (value !== null) {
      return value
    }
    return null
  } catch (error) {
    console.log(error)
  }
}

export {
  DEFAULT_PRESETS,
  _initializePresets,
  _storeData,
  _retrieveData,
  _clearData
}
