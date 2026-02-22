import React from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';

interface IColorPickerProps {
  colors: string[];
  selected: string;
  onSelect: (color: string) => void;
}

const ColorPicker: React.FC<IColorPickerProps> = ({colors, selected, onSelect}) => (
  <View style={styles.container}>
    {colors.map(color => (
      <TouchableOpacity
        key={color}
        style={[styles.color, {backgroundColor: color}, selected === color && styles.selected]}
        onPress={() => onSelect(color)}
        accessibilityLabel={`Select color ${color}`}
      />
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  color: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  selected: {
    borderWidth: 3,
    borderColor: '#333',
  },
});

export default ColorPicker;
