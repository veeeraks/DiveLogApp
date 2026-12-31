import { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { doc, firestore, DIVES, updateDoc } from '../firebase/Config';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import DiveForm from '../components/DiveForm';
import type { DiveFormValues, DiveStackParamList } from '../types/Dive';

type Props = NativeStackScreenProps<DiveStackParamList, 'EditDive'>;

export default function EditDiveScreen({ navigation, route }: Props) {
    const { dive } = route.params;
    const [editedDive, setEditedDive] = useState<DiveFormValues>({
        name: dive.name,
        location: dive.location,
        date: dive.date,
        duration: dive.duration ?? '',
        maxDepth: dive.maxDepth ?? '',
        notes: dive.notes ?? '',
    });
    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (field: keyof DiveFormValues, value: string): void => {
        setEditedDive((currentData) => ({ ...currentData, [field]: value }));
    };

    const handleSaveDive = async (): Promise<void> => {
        if (!editedDive.name.trim() || !editedDive.location.trim() || !editedDive.date.trim()) {
            Alert.alert('Missing information', 'Enter a dive name, location, and date.');
            return;
        }

        setIsSaving(true);

        try {
            await updateDoc(doc(firestore, DIVES, dive.id), {
                name: editedDive.name,
                location: editedDive.location,
                date: editedDive.date,
                duration: editedDive.duration,
                maxDepth: editedDive.maxDepth,
                notes: editedDive.notes,
            });
            navigation.goBack();
        } catch (error) {
            console.error('Error updating dive: ', error);
            Alert.alert('Could not save dive', 'Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <DiveForm
                    title="Edit Dive"
                    submitLabel="Save Changes"
                    values={editedDive}
                    isSaving={isSaving}
                    onChange={handleChange}
                    onSubmit={handleSaveDive}
                />
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
});