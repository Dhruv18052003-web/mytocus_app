import React, {useState, useEffect, useRef} from 'react';
import {TextInput, StyleSheet, ScrollView, Text, KeyboardAvoidingView, Platform, Alert} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Button} from '@rneui/themed';
import Toast from 'react-native-toast-message';
import {TaskStackParamList} from '../navigation/types';
import {useCategoryStore} from '../store/categoryStore';
import * as categoryService from '../services/categoryService';
import ColorPicker from '../components/atoms/ColorPicker';
import {CATEGORY_COLORS} from '../constants/categoryColors';

type Props = NativeStackScreenProps<TaskStackParamList, 'CategoryForm'>;

const MAX_NAME_LENGTH = 50;

const CategoryFormScreen: React.FC<Props> = ({navigation, route}) => {
  const categoryId = route.params?.categoryId;
  const isEditing = !!categoryId;

  const [name, setName] = useState('');
  const [color, setColor] = useState(CATEGORY_COLORS[0]);
  const [nameError, setNameError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const nameInputRef = useRef<TextInput>(null);
  const {addCategory, updateCategory, deleteCategory} = useCategoryStore();

  useEffect(() => {
    if (isEditing && categoryId) {
      categoryService.getCategoryById(categoryId).then(cat => {
        if (cat) {
          setName(cat.name);
          setColor(cat.color);
        }
      });
    }
    setTimeout(() => nameInputRef.current?.focus(), 100);
  }, [isEditing, categoryId]);

  const validate = (): boolean => {
    if (!name.trim()) {
      setNameError('Category name is required');
      return false;
    }
    if (name.length > MAX_NAME_LENGTH) {
      setNameError(`Name must be ${MAX_NAME_LENGTH} characters or less`);
      return false;
    }
    setNameError('');
    return true;
  };

  const handleSave = async () => {
    if (!validate()) {
      return;
    }

    setIsLoading(true);
    try {
      if (isEditing && categoryId) {
        await updateCategory(categoryId, {name: name.trim(), color});
        Toast.show({type: 'success', text1: 'Category updated'});
      } else {
        await addCategory(name.trim(), color);
        Toast.show({type: 'success', text1: 'Category created'});
      }
      navigation.goBack();
    } catch (e) {
      const msg = (e as Error).message;
      if (msg.includes('unique')) {
        setNameError('Category name must be unique');
      } else {
        Toast.show({type: 'error', text1: 'Failed to save category'});
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Category',
      'Delete category? Tasks will be moved to Uncategorized.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteCategory(categoryId!);
              Toast.show({type: 'success', text1: 'Category deleted'});
              navigation.goBack();
            } catch {
              Toast.show({type: 'error', text1: 'Failed to delete category'});
            }
          },
        },
      ],
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>Name *</Text>
        <TextInput
          ref={nameInputRef}
          style={[styles.input, nameError && styles.inputError]}
          value={name}
          onChangeText={text => {
            setName(text);
            if (nameError) {
              setNameError('');
            }
          }}
          placeholder="Enter category name..."
          maxLength={MAX_NAME_LENGTH}
        />
        {nameError ? <Text style={styles.error}>{nameError}</Text> : null}

        <Text style={styles.label}>Color</Text>
        <ColorPicker colors={CATEGORY_COLORS} selected={color} onSelect={setColor} />

        <Button
          title={isEditing ? 'Save Changes' : 'Create Category'}
          onPress={handleSave}
          loading={isLoading}
          disabled={isLoading}
          buttonStyle={styles.saveButton}
        />

        {isEditing && (
          <Button title="Delete Category" onPress={handleDelete} buttonStyle={styles.deleteButton} titleStyle={styles.deleteTitle} type="outline" />
        )}
      </ScrollView>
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
  error: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 4,
  },
  saveButton: {
    marginTop: 24,
    borderRadius: 8,
  },
  deleteButton: {
    marginTop: 16,
    borderRadius: 8,
    borderColor: '#ef4444',
  },
  deleteTitle: {
    color: '#ef4444',
  },
});

export default CategoryFormScreen;
