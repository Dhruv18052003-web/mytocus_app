import React from 'react';
import {Text, StyleSheet} from 'react-native';
import {getDueDateDisplay} from '../../utils/dateUtils';

interface IDueDateDisplayProps {
  dueDate: string | null;
  isCompleted: boolean;
}

const DueDateDisplay: React.FC<IDueDateDisplayProps> = ({dueDate, isCompleted}) => {
  const display = getDueDateDisplay(dueDate, isCompleted);
  if (!display) {
    return null;
  }
  return <Text style={[styles.text, {color: display.color}]}>📅 {display.text}</Text>;
};

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
  },
});

export default DueDateDisplay;
