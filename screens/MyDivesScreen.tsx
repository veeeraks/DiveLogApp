import { StatusBar } from 'expo-status-bar';
import { Button, Pressable, FlatList, StyleSheet, Text, View } from 'react-native';
import { collection, firestore, DIVES, query, orderBy, onSnapshot } from '../firebase/Config';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import type { DiveData, DiveRecord, DiveStackParamList } from '../types/Dive';

// Props tells the type of the navigation stack and the screen name
type Props = NativeStackScreenProps<DiveStackParamList, 'MyDives'>;

// Helper function to format the date from YYYY-MM-DD to DD/MM/YYYY
function formatDiveDate(date: string): string {
    const parts = date.split('-');
    if (parts.length !== 3 || parts.some(part => !part)) return date;

    const [year, month, day] = parts;
    return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
}

export default function MyDivesScreen({ navigation }: Props) {
    // State to hold the list of dives fetched from Firestore, starting with an empty array
    const [dives, setDives] = useState<DiveRecord[]>([]);

    useEffect(() => {
        const colRef = collection(firestore, DIVES);
        const q = query(colRef, orderBy('date', 'desc'));

        // Live listener for the dives collection, updates the state whenever the data changes
        const unsubscribe = onSnapshot(q, (snap) => {

            // snap.docs.map() processes each document in the snapshot
            const rows: DiveRecord[] = snap.docs.map((document) => {

                // document.data() as gets the saved data and casts it to DiveData
                const data = document.data() as DiveData;

                // Return a new object that includes the document ID and the data
                return { ...data, id: document.id };
            });
            setDives(rows);
        }, (error) => {
            console.error('onSnapshot error: ', error);
        });

        // Cleanup function to unsubscribe from the live listener when the component unmounts
        return () => {
            unsubscribe();
        };
    }, []);

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <View style={styles.form}>
                    <FlatList
                        style={styles.flatList}
                        data={dives}
                        // renderItem describes how to display each item
                        renderItem={({ item }) => (
                            <Pressable
                                style={styles.diveRow}
                                onPress={() => navigation.navigate('DiveDetail', { dive: item })}
                            >
                                <Text style={styles.diveName}>{item.name}</Text>
                                <Text style={styles.diveDate}>{formatDiveDate(item.date)}</Text>
                            </Pressable>
                        )}
                        keyExtractor={(item) => item.id}
                    />
                    <Button
                        title="Add Dive"
                        onPress={() => navigation.navigate('AddDive')}
                    />
                    <StatusBar style="auto" />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    form: {
        flex: 1,
        justifyContent: 'flex-start',
    },
    flatList: {
        flex: 1,
    },
    diveItem: {
        fontSize: 16,
        marginBottom: 10,
    },
    diveRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 10,
        marginBottom: 10,
    },
    diveName: {
        flex: 1,
        fontSize: 18,
        fontWeight: 'bold',
    },
    diveDate: {
        fontSize: 16,
        color: 'gray',
        textAlign: 'right',
        marginLeft: 12,
    },
});