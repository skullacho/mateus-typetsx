import{
    View, Text, TextInput,
    TouchableOpacity, StyleSheet
} from 'react-native'
import type { TaskFormProps } from '../types'
import {
    colors, spacing, typography,
    borderRadius, shadows
} from '../styles/theme'

function TaskForm({
    form,
    onSubmit,
    onChange,
    submitting = false,
    editingTaskId= null,
    onCancelEdit
}: Readonly<TaskFormProps>) {
    return (
        <View style = {styles.container}>
            <Text style = {styles.title}>
                {editingTaskId == null ?
                    'Adicionar Nova Tarefa' : 'Editar Tarefa'}
            </Text>
    
                    <View style = {styles.formGroup}>
                        <Text style = {styles.label}>Titulo</Text>
                        <TextInput
                            style={styles.input}
                            placeholder='Digite o titulo da tarefa'
                            value={form.title}
                            onChangeText={(text) => onChange('title', text)}
                            editable={!submitting}
                        />
                    </View>
                    
                    <View style = {styles.formGroup}>
                        <Text style = {styles.label}>Descrição</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder='Adicione uma descrição para a tarefa (Opcional)'
                            value={form.description}
                            onChangeText={(text) => onChange('description', text)}
                            multiline
                            numberOfLines={3}
                            editable={!submitting}
                        />
                    </View>
                    