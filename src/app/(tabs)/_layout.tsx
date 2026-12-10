import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#305ea9',
                tabBarInactiveTintColor: '#888',
                tabBarStyle: { backgroundColor: '#121212', borderTopColor: '#282828' },
                headerStyle: { backgroundColor: '#121212' },
                headerTintColor: '#fff',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Álbumes',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="disc-outline" size={size} color={color as string} />
                    ),
                }}
            />
            <Tabs.Screen
                name="agregar"
                options={{
                    title: 'Agregar Álbum',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="add-circle-outline" size={size} color={color as string} />
                    ),
                }}
            />
        </Tabs>
    );
}