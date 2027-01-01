import { useEffect, useState } from 'react';
import { Alert, Button, Modal, StyleSheet, Text, View } from 'react-native';
import { usePreventRemove } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { doc, updateDoc, firestore, DIVES } from '../firebase/Config';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import DiveForm from '../components/DiveForm';
import type { DiveFormValues, DiveStackParamList } from '../types/Dive';

type Props = NativeStackScreenProps<DiveStackParamList, 'EditDive'>;
type ConfirmationMode = 'discard' | 'busy' | null;
type ExitAfterSuccess = 'back' | null;

export default function EditDiveScreen({ navigation, route }: Props) {
    const { dive } = route.params; // original dive object passed from the DiveDetailsScreen
    const [editedDive, setEditedDive] = useState<DiveFormValues>({
        name: dive.name,
        location: dive.location,
        date: dive.date,
        duration: dive.duration ?? '',
        maxDepth: dive.maxDepth ?? '',
        notes: dive.notes ?? '',
    });
    const [isSaving, setIsSaving] = useState(false);
    const [confirmationMode, setConfirmationMode] = useState<ConfirmationMode>(null); // determines which modal state is shown
    const [pendingNavigationAction, setPendingNavigationAction] =
        useState<Parameters<typeof navigation.dispatch>[0] | null>(null);
        // stores an attempted navigation action until the user chooses to discard or stay
    const [exitAfterSuccess, setExitAfterSuccess] = useState<ExitAfterSuccess>(null); // determines when to navigate back after a successful save

    const handleChange = (field: keyof DiveFormValues, value: string): void => {
        setEditedDive((currentData) => ({ ...currentData, [field]: value }));
    };

    const handleSaveDive = async (): Promise<void> => {
        if (!editedDive.name.trim() || !editedDive.location.trim() || !editedDive.date.trim()) { // trim() removes surrounding whitespaces
            Alert.alert('Missing information', 'Enter a dive name, location, and date.');
            return;
        }

        setIsSaving(true); // disables the form inputs and Save button, and shows the "Please wait" modal

        try {
            await updateDoc(doc(firestore, DIVES, dive.id), {
                name: editedDive.name,
                location: editedDive.location,
                date: editedDive.date,
                duration: editedDive.duration,
                maxDepth: editedDive.maxDepth,
                notes: editedDive.notes,
            });
            setConfirmationMode(null); // closes the modal
            setExitAfterSuccess('back'); // navigates back to the DiveDetailsScreen after a successful save
        } catch (error) {
            setConfirmationMode(null);
            console.error('Error updating dive: ', error);
            Alert.alert('Could not save dive', 'Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    const hasUnsavedChanges =
        editedDive.name !== dive.name ||
        editedDive.location !== dive.location ||
        editedDive.date !== dive.date ||
        editedDive.duration !== (dive.duration ?? '') ||
        editedDive.maxDepth !== (dive.maxDepth ?? '') ||
        editedDive.notes !== (dive.notes ?? '');
        // compares every field with the original dive object to determine if there are unsaved changes
        // does not compare Firestore timestamps or other fields not exposed by DiveForm

    const shouldPreventRemoval =
        exitAfterSuccess === null && (hasUnsavedChanges || isSaving);
        // prevents the user from navigating away from the screen if there are unsaved changes or if a save operation is in progress

    usePreventRemove(
        shouldPreventRemoval,
        ({ data }) => {
            if (isSaving) {
                setConfirmationMode('busy');
                return;
            }

            setPendingNavigationAction(data.action); // navigation action is stored until the user chooses to discard or stay
            setConfirmationMode('discard');
        });

    useEffect(() => {
        if (exitAfterSuccess === null) return;

        if (exitAfterSuccess === 'back') {
            navigation.goBack(); // navigates back to the DiveDetailsScreen after a successful save
        }

        setExitAfterSuccess(null);
    }, [exitAfterSuccess, navigation]); // runs only when exitAfterSuccess or navigation changes, to avoid unnecessary re-renders

    const cancelConfirmation = () => {
        if (isSaving) return;

        setConfirmationMode(null); // closes the modal
        setPendingNavigationAction(null); // clears the stored navigation action
    };

    const discardChangesAndLeave = () => {
        const action = pendingNavigationAction;
        cancelConfirmation();

        if (action) {
            navigation.dispatch(action); // executes the stored navigation action after discarding changes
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

                <Modal
                    visible={confirmationMode !== null}
                    transparent
                    animationType="fade"
                    onRequestClose={cancelConfirmation}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalCard}>
                            <Text style={styles.modalTitle}>
                                {confirmationMode === 'discard'
                                        ? 'Discard changes'
                                        : 'Please wait'}
                            </Text>
                            <Text style={styles.modalMessage}>
                                {confirmationMode === 'discard'
                                    ? 'Are you sure you want to discard your changes?'
                                    : 'Saving your changes. Please wait.'}
                            </Text>
                            <View style={styles.modalButtons}>
                                {confirmationMode === 'discard' && (
                                    <Button
                                        title="Discard edits"
                                        onPress={discardChangesAndLeave}
                                        color="#B00020"
                                    />
                                )}
                                {confirmationMode !== 'busy' && (
                                    <Button
                                        title="Stay"
                                        onPress={cancelConfirmation}
                                    />
                                )}
                            </View>
                        </View>
                    </View>
                </Modal>

            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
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