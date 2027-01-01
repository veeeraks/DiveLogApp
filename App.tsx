import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MyDivesScreen from './screens/MyDivesScreen';
import DiveDetailScreen from './screens/DiveDetailScreen';
import EditDiveScreen from './screens/EditDiveScreen';
import AddDiveScreen from './screens/AddDiveScreen';
import { DiveStackParamList } from './types/Dive';

const Stack = createNativeStackNavigator<DiveStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MyDives"
          component={MyDivesScreen}
        />
        <Stack.Screen
          name="AddDive"
          component={AddDiveScreen}
          options={{ title: 'Add Dive' }}
        />
        <Stack.Screen
          name="DiveDetail"
          component={DiveDetailScreen}
          options={({ route }) => ({ title: route.params.dive.name })}
        />
        <Stack.Screen
          name="EditDive"
          component={EditDiveScreen}
          options={{ title: 'Edit Dive' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}