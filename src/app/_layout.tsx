import { Stack } from 'expo-router';

export default function RootLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
                name="album/[id]"
                options={{
                    headerShown: true,
                    title: '',
                    headerTransparent: true,
                    headerShadowVisible: false,
                    headerBackButtonDisplayMode: 'minimal',
                    headerStyle: { backgroundColor: 'transparent' },
                    headerTintColor: '#fff',
                }}
            />
            <Stack.Screen
                name="album/editar/[id]"
                options={{
                    headerShown: true,
                    title: 'Editar álbum',
                    headerBackButtonDisplayMode: 'minimal',
                    headerStyle: { backgroundColor: '#121212' },
                    headerTintColor: '#fff',
                }}
            />
        </Stack>
    );
}