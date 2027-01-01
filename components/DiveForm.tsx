import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import type { DiveFormValues } from '../types/Dive';

// Information the parent screen must give to the component
interface DiveFormProps {
    title: string; // required heading text
    submitLabel?: string; // optional text for the button, "Save"
    values: DiveFormValues; // current values for all form fields
    isSaving: boolean; // is the saving in process
    onChange: (field: keyof DiveFormValues, value: string) => void;
        // callback when a value changes,
        // keyof limits the field name to one of the actual form fields -> prevents typos, that could not be caught
    onSubmit: () => void; // callback when the Save is pressed, parent screen decides what saving means
    onDelete?: () => void; // callback when the Delete is pressed in EditDiveScreen
}

export default function DiveForm({
    title,
    submitLabel = 'Save',
    values,
    isSaving,
    onChange,
    onSubmit,
    onDelete,
}: DiveFormProps) {
    return (
        <View style={styles.form}>
            <Text style={styles.title}>{title}</Text>

            <Text style={styles.inputLabel}>Dive Name</Text>
            <TextInput
                style={styles.input}
                value={values.name}
                editable={!isSaving}
                onChangeText={(text) => onChange('name', text)}
            />

            <Text style={styles.inputLabel}>Location</Text>
            <TextInput
                style={styles.input}
                value={values.location}
                editable={!isSaving}
                onChangeText={(text) => onChange('location', text)}
            />

            <Text style={styles.inputLabel}>Date</Text>
            <TextInput
                style={styles.input}
                value={values.date}
                placeholder="YYYY-MM-DD"
                editable={!isSaving}
                onChangeText={(text) => onChange('date', text)}
            />

            <Text style={styles.inputLabel}>Duration</Text>
            <TextInput
                style={styles.input}
                value={values.duration}
                editable={!isSaving}
                onChangeText={(text) => onChange('duration', text)}
            />

            <Text style={styles.inputLabel}>Max Depth</Text>
            <TextInput
                style={styles.input}
                value={values.maxDepth}
                editable={!isSaving}
                onChangeText={(text) => onChange('maxDepth', text)}
            />

            <Text style={styles.inputLabel}>Notes</Text>
            <TextInput
                style={styles.input}
                value={values.notes}
                editable={!isSaving}
                onChangeText={(text) => onChange('notes', text)}
            />

            <Button
                title={submitLabel}
                onPress={onSubmit}
                disabled={isSaving}
            />

            {onDelete && (
                <Button
                    title="Delete"
                    onPress={onDelete}
                    color="#862d2d"
                    disabled={isSaving}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    form: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',
        padding: 10,
        marginVertical: 5,
        borderRadius: 5,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
    },
});