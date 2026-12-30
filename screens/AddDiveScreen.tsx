import { StatusBar } from 'expo-status-bar'
import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import { addDoc, collection, DIVES, firestore, serverTimestamp } from '../firebase/Config'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { DiveData } from '../types/Dive'

export default function AddDiveScreen() {

    const [newDiveData, setNewDiveData] = useState<DiveData>({
        name: '',
        location: '',
        date: '',
        duration: '',
        maxDepth: '',
        notes: ''
    })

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
                <View style={styles.form}>
                    <Text style={styles.title}>New Dive</Text>
                    <Text style={styles.inputLabel}>Dive Name</Text>
                    <TextInput
                        style={styles.input}
                        value={newDiveData.name}
                        // ... copies the existing newDiveData and updates the name field with the new text
                        onChangeText={(text) => setNewDiveData({ ...newDiveData, name: text })}
                    />
                    <Text style={styles.inputLabel}>Location</Text>
                    <TextInput
                        style={styles.input}
                        value={newDiveData.location}
                        onChangeText={(text) => setNewDiveData({ ...newDiveData, location: text })}
                    />
                    <Text style={styles.inputLabel}>Date</Text>
                    <TextInput
                        style={styles.input}
                        value={newDiveData.date}
                        placeholder="YYYY-MM-DD"
                        onChangeText={(text) => setNewDiveData({ ...newDiveData, date: text })}
                    />
                    <Text style={styles.inputLabel}>Duration</Text>
                    <TextInput
                        style={styles.input}
                        value={newDiveData.duration}
                        onChangeText={(text) => setNewDiveData({ ...newDiveData, duration: text })}
                    />
                    <Text style={styles.inputLabel}>Max Depth</Text>
                    <TextInput
                        style={styles.input}
                        value={newDiveData.maxDepth}
                        onChangeText={(text) => setNewDiveData({ ...newDiveData, maxDepth: text })}
                    />
                    <Text style={styles.inputLabel}>Notes</Text>
                    <TextInput
                        style={styles.input}
                        value={newDiveData.notes}
                        onChangeText={(text) => setNewDiveData({ ...newDiveData, notes: text })}
                    />
                    <Button title="Save" onPress={handleSaveDive} disabled={isSaving} />
                </View>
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