import { StatusBar } from 'expo-status-bar'
import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import { addDoc, collection, DIVES, firestore, serverTimestamp } from '../firebase/Config'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import React, { useEffect, useState } from 'react'
import { DiveData } from '../types/Dive'

export default function AddDiveScreen() {
    const [diveData, setDiveData] = useState<DiveData>({
        name: '',
        location: '',
        date: '',
        duration: '',
        maxDepth: '',
        notes: ''
    })

    const handleSaveDive = async (): Promise<void> => {
        try {
            const colRef = collection(firestore,DIVES);
            
            await addDoc(colRef, {
                name: diveData.name,
                location: diveData.location,
                date: diveData.date,
                duration: diveData.duration,
                maxDepth: diveData.maxDepth,
                notes: diveData.notes,
                createdAt: serverTimestamp(),
            });

            setDiveData({
                name: '',
                location: '',
                date: '',
                duration: '',
                maxDepth: '',
                notes: ''
            });

        } catch (error) {
            console.error('Error saving dive: ', error);
        }
    }

    const [isSaving, setIsSaving] = useState(false);

    const handleSaveButtonPress = async (): Promise<void> => {
        if (!diveData.name || !diveData.location || !diveData.date || !diveData.duration || !diveData.maxDepth) return;
        setIsSaving(true);
        try {
            const colRef = collection(firestore, DIVES);
            await addDoc(colRef, {
                name: diveData.name,
                location: diveData.location,
                date: diveData.date,
                duration: diveData.duration,
                maxDepth: diveData.maxDepth,
                notes: diveData.notes,
                createdAt: serverTimestamp(),
            });
            setDiveData({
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
                        value={diveData.name}
                        onChangeText={(text) => setDiveData({ ...diveData, name: text })}
                    />
                    <Text style={styles.inputLabel}>Location</Text>
                    <TextInput
                        style={styles.input}
                        value={diveData.location}
                        onChangeText={(text) => setDiveData({ ...diveData, location: text })}
                    />
                    <Text style={styles.inputLabel}>Date</Text>
                    <TextInput
                        style={styles.input}
                        value={diveData.date}
                        onChangeText={(text) => setDiveData({ ...diveData, date: text })}
                    />
                    <Text style={styles.inputLabel}>Duration</Text>
                    <TextInput
                        style={styles.input}
                        value={diveData.duration}
                        onChangeText={(text) => setDiveData({ ...diveData, duration: text })}
                    />
                    <Text style={styles.inputLabel}>Max Depth</Text>
                    <TextInput
                        style={styles.input}
                        value={diveData.maxDepth}
                        onChangeText={(text) => setDiveData({ ...diveData, maxDepth: text })}
                    />
                    <Text style={styles.inputLabel}>Notes</Text>
                    <TextInput
                        style={styles.input}
                        value={diveData.notes}
                        onChangeText={(text) => setDiveData({ ...diveData, notes: text })}
                    />
                    <Button title="Save" onPress={handleSaveButtonPress} />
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