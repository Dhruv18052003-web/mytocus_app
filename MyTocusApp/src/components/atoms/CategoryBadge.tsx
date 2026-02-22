import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

interface ICategoryBadgeProps {
  color: string;
  name?: string;
}

const CategoryBadge: React.FC<ICategoryBadgeProps> = ({color, name}) => (
  <View style={styles.container}>
    <View style={[styles.dot, {backgroundColor: color}]} />
    {name && <Text style={styles.name} numberOfLines={1}>{name}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  name: {
    marginLeft: 6,
    fontSize: 12,
    color: '#666',
  },
});

export default CategoryBadge;
