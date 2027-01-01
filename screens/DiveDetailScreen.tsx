import { useEffect, useState } from 'react';
import { Alert, Button, Modal, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import DiveDetailCard from '../components/DiveDetailCard';
import { deleteDoc, doc, firestore, DIVES, onSnapshot } from '../firebase/Config';
import type { DiveData, DiveRecord, DiveStackParamList } from '../types/Dive';

// Props tells the type of the navigation stack and the screen name
type Props = NativeStackScreenProps<DiveStackParamList, 'DiveDetail'>;

// Displays the details of a specific dive, route.params.dive is the dive record passed from the previous screen
export default function DiveDetailScreen({ navigation, route }: Props) {
    const [dive, setDive] = useState<DiveRecord>(route.params.dive);
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const diveRef = doc(firestore, DIVES, route.params.dive.id);
        const unsubscribe = onSnapshot(diveRef, (snapshot) => {
            if (snapshot.exists()) {
                const data = snapshot.data() as DiveData;
                setDive({ ...data, id: snapshot.id });
            }
        }, (error) => {
            console.error('Dive detail listener error: ', error);
        });

        return unsubscribe;
    }, [route.params.dive.id]);

    useEffect(() => {
        navigation.setOptions({ title: dive.name });
    }, [dive.name, navigation]);

    const handleDeleteDive = async (): Promise<void> => {
        setIsDeleting(true);

        try {
            await deleteDoc(doc(firestore, DIVES, dive.id));
            setShowDeleteConfirmation(false);
            navigation.popToTop();
        } catch (error) {
            setShowDeleteConfirmation(false);
            console.error('Error deleting dive: ', error);
            Alert.alert('Could not delete dive', 'Please try again.');
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <View style={styles.container}>
            <DiveDetailCard dive={dive} />
            <Button
                title="Edit Dive"
                onPress={() => navigation.navigate('EditDive', { dive })}
            />
            <View style={styles.deleteButton}>
                <Button
                    title="Delete Dive"
                    onPress={() => setShowDeleteConfirmation(true)}
                    color="#862d2d"
                    disabled={isDeleting}
                />
            </View>

            <Modal
                visible={showDeleteConfirmation}
                transparent
                animationType="fade"
                onRequestClose={() => {
                    if (!isDeleting) setShowDeleteConfirmation(false);
                }}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>
                            {isDeleting ? 'Deleting Dive' : 'Delete Dive'}
                        </Text>
                        <Text style={styles.modalMessage}>
                            {isDeleting
                                ? 'Deleting this dive. Please wait.'
                                : 'Are you sure you want to delete this dive?'}
                        </Text>
                        <View style={styles.modalButtons}>
                            {!isDeleting && (
                                <>
                                    <Button
                                        title="Delete"
                                        onPress={handleDeleteDive}
                                        color="#B00020"
                                    />
                                    <Button
                                        title="Cancel"
                                        onPress={() => setShowDeleteConfirmation(false)}
                                    />
                                </>
                            )}
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    deleteButton: {
        marginTop: 10,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalCard: {
        width: '100%',
        maxWidth: 400,
        padding: 20,
        borderRadius: 12,
        backgroundColor: 'white',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    modalMessage: {
        fontSize: 16,
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
});