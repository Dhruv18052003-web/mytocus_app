import React, {useState, useEffect, useRef} from 'react';
import {View, TextInput, StyleSheet, ScrollView, Text, KeyboardAvoidingView, Platform, TouchableOpacity} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button} from '@rneui/themed';
import DateTimePicker from '@react-native-community/datetimepicker';
import Toast from 'react-native-toast-message';
import {format, startOfDay} from 'date-fns';
import {TaskStackParamList} from '../navigation/types';
import {useTaskStore} from '../store/taskStore';
import {useCategoryStore} from '../store/categoryStore';
import {Priority} from '../types/task';
import * as taskService from '../services/taskService';
import CategoryPicker from '../components/molecules/CategoryPicker';
import CategoryBadge from '../components/atoms/CategoryBadge';
import PriorityPicker from '../components/molecules/PriorityPicker';
import PriorityBadge from '../components/atoms/PriorityBadge';
import {PRIORITY_OPTIONS} from '../constants/priority';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskForm'>;

const MAX_TITLE_LENGTH = 200;
const MAX_DESCRIPTION_LENGTH = 1000;

const TaskFormScreen: React.FC<Props> = ({navigation, route}) => {
  const taskId = route.params?.taskId;
  const isEditing = !!taskId;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [titleError, setTitleError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showPriorityPicker, setShowPriorityPicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const titleInputRef = useRef<TextInput>(null);
  const {addTask, updateTask} = useTaskStore();
  const {categories, fetchCategories} = useCategoryStore();

  useEffect(() => {
    fetchCategories();
    if (isEditing && taskId) {
      taskService.getTaskById(taskId).then(task => {
        if (task) {
          setTitle(task.title);
          setDescription(task.description || '');
          setCategoryId(task.categoryId);
          setPriority(task.priority);
          setDueDate(task.dueDate ? new Date(task.dueDate) : null);
        }
      });
    }
    setTimeout(() => titleInputRef.current?.focus(), 100);
  }, [isEditing, taskId, fetchCategories]);

  const validate = (): boolean => {
    if (!title.trim()) {
      setTitleError('Title is required');
      return false;
    }
    if (title.length > MAX_TITLE_LENGTH) {
      setTitleError(`Title must be ${MAX_TITLE_LENGTH} characters or less`);
      return false;
    }
    setTitleError('');
    return true;
  };

  const handleSave = async () => {
    if (!validate()) {
      return;
    }

    setIsLoading(true);
    try {
      const dueDateStr = dueDate ? dueDate.toISOString() : null;
      if (isEditing && taskId) {
        await updateTask(taskId, {title: title.trim(), description: description.trim() || null, categoryId, priority, dueDate: dueDateStr});
        Toast.show({type: 'success', text1: 'Task updated'});
      } else {
        await addTask(title.trim(), description.trim() || undefined, categoryId, priority, dueDateStr);
        Toast.show({type: 'success', text1: 'Task created'});
      }
      navigation.goBack();
    } catch {
      Toast.show({type: 'error', text1: 'Failed to save task'});
    } finally {
      setIsLoading(false);
    }
  };

  const selectedCategory = categories.find(c => c.id === categoryId);
  const selectedPriorityLabel = PRIORITY_OPTIONS.find(p => p.value === priority)?.label || 'Medium';

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Title *</Text>
        <TextInput
          ref={titleInputRef}
          style={[styles.input, titleError && styles.inputError]}
          value={title}
          onChangeText={text => {
            setTitle(text);
            if (titleError) {
              setTitleError('');
            }
          }}
          placeholder="Enter task title..."
          maxLength={MAX_TITLE_LENGTH}
        />
        {titleError ? <Text style={styles.error}>{titleError}</Text> : null}

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Enter description..."
          multiline
          maxLength={MAX_DESCRIPTION_LENGTH}
        />
        <Text style={styles.charCount}>{description.length}/{MAX_DESCRIPTION_LENGTH}</Text>

        <Text style={styles.label}>Category</Text>
        <TouchableOpacity style={styles.field} onPress={() => setShowCategoryPicker(true)}>
          {selectedCategory ? (
            <CategoryBadge color={selectedCategory.color} name={selectedCategory.name} />
          ) : (
            <Text style={styles.placeholder}>Uncategorized</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.label}>Priority</Text>
        <TouchableOpacity style={styles.field} onPress={() => setShowPriorityPicker(true)}>
          <View style={styles.row}>
            <PriorityBadge priority={priority} />
            <Text style={styles.fieldText}>{selectedPriorityLabel}</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.label}>Due Date</Text>
        <View style={styles.dateRow}>
          <TouchableOpacity style={[styles.field, styles.dateField]} onPress={() => setShowDatePicker(true)}>
            <Text style={dueDate ? styles.fieldText : styles.placeholder}>
              {dueDate ? format(dueDate, 'dd/MM/yyyy') : '📅 Select date...'}
            </Text>
          </TouchableOpacity>
          {dueDate && (
            <TouchableOpacity style={styles.clearButton} onPress={() => setDueDate(null)}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>

        <Button
          title={isEditing ? 'Save Changes' : 'Create Task'}
          onPress={handleSave}
          loading={isLoading}
          disabled={isLoading}
          buttonStyle={styles.saveButton}
        />
      </ScrollView>

      <CategoryPicker
        visible={showCategoryPicker}
        categories={categories}
        selected={categoryId}
        onSelect={setCategoryId}
        onClose={() => setShowCategoryPicker(false)}
      />

      <PriorityPicker
        visible={showPriorityPicker}
        selected={priority}
        onSelect={setPriority}
        onClose={() => setShowPriorityPicker(false)}
      />

      {showDatePicker && (
        <DateTimePicker
          value={dueDate || new Date()}
          mode="date"
          display="default"
          minimumDate={isEditing ? undefined : startOfDay(new Date())}
          onChange={(_, date) => {
            setShowDatePicker(false);
            if (date) {
              setDueDate(date);
            }
          }}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#ef4444',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  error: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
  charCount: {
    fontSize: 12,
    color: '#888',
    textAlign: 'right',
    marginTop: 4,
  },
  field: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    minHeight: 48,
    justifyContent: 'center',
  },
  placeholder: {
    fontSize: 14,
    color: '#888',
  },
  fieldText: {
    fontSize: 14,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateField: {
    flex: 1,
  },
  clearButton: {
    padding: 12,
  },
  clearText: {
    color: '#EF4444',
    fontSize: 14,
  },
  saveButton: {
    marginTop: 24,
    borderRadius: 8,
  },
});

export default TaskFormScreen;
