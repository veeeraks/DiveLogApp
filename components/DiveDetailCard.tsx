import { StyleSheet, Text, View } from 'react-native';
import type { DiveData } from '../types/Dive';

// props object
interface DiveDetailCardProps {
    // description of the dive inside the object
    dive: DiveData;
}

export default function DiveDetailCard({ dive }: DiveDetailCardProps) {
    return (
        <View style={styles.container}>
            <Text>{dive.name}</Text>
            <Text>Date: {dive.date}</Text>
            <Text>Location: {dive.location}</Text>
            {dive.duration ? <Text>Duration: {dive.duration}</Text> : null}
            {dive.maxDepth ? <Text>Max depth: {dive.maxDepth}</Text> : null}
            {dive.notes ? <Text>Notes: {dive.notes}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        marginBottom: 10,
        backgroundColor: '#f0f0f0',
        borderRadius: 5,
    },
});