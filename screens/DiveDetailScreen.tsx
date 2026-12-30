import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import DiveDetailCard from '../components/DiveDetailCard';
import type { DiveStackParamList } from '../types/Dive';

// Props tells the type of the navigation stack and the screen name
type Props = NativeStackScreenProps<DiveStackParamList, 'DiveDetail'>;

// Displays the details of a specific dive, route.params.dive is the dive record passed from the previous screen
export default function DiveDetailScreen({ route }: Props) {
    return <DiveDetailCard dive={route.params.dive} />;
}