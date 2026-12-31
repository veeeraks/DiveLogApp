import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import { addDoc, collection, DIVES, firestore, serverTimestamp } from '../firebase/Config'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import DiveForm from '../components/DiveForm'
import type { DiveFormValues } from '../types/Dive'

export default function AddDiveScreen() {

    const [newDiveData, setNewDiveData] = useState<DiveFormValues>({
        name: '',
        location: '',
        date: '',
        duration: '',
        maxDepth: '',
        notes: ''
    })

    // updates the blank data
    const handleChange = (field: keyof DiveFormValues, value: string): void => {
        // function takes currentData & returns a new object,
        // ...currenData copies all the excisting fields into a new object
        // [field]: value adds or replaces the property which name is in field
        setNewDiveData((currentData) => ({ ...currentData, [field]: value }));
    };

    const [isSaving, setIsSaving] = useState(false);

    const handleSaveDive = async (): Promise<void> => {

        if (!newDiveData.name || !newDiveData.location || !newDiveData.date) return;

        setIsSaving(true);

        try {
            const colRef = collection(firestore, DIVES);
            await addDoc(colRef, {
                name: newDiveData.name,
                location: newDiveData.location,
                date: newDiveData.date,
                // if duration has a value, add it to the object & if not, nothing is added
                ...(newDiveData.duration && { duration: newDiveData.duration }),
                ...(newDiveData.maxDepth && { maxDepth: newDiveData.maxDepth }),
                ...(newDiveData.notes && { notes: newDiveData.notes }),
                createdAt: serverTimestamp(),
            });

            setNewDiveData({
                name: '',
                location: '',
                date: '',
                duration: '',
                maxDepth: '',
                notes: ''
            });
        } catch (error) {
            console.error('Error saving dive: ', error);
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <DiveForm
                    title="New Dive"
                    values={newDiveData}
                    isSaving={isSaving}
                    onChange={handleChange}
                    onSubmit={handleSaveDive}
                />
                <StatusBar style="auto" />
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