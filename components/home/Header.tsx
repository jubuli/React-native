import { StyleSheet, View, TouchableOpacity, ImageBackground } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ui';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Header() {
    const insets = useSafeAreaInsets();

    return (
        <ImageBackground
            source={require('@/assets/images/Group 20 (2).png')}
            style={styles.container}
            resizeMode="cover"
        >
            <View style={[styles.content, { paddingTop: insets.top + 10 }]}>
                <View style={styles.topBar}>
                    <TouchableOpacity>
                        <MaterialCommunityIcons name="menu" size={28} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <MaterialCommunityIcons name="bell-outline" size={24} color="white" />
                    </TouchableOpacity>
                </View>

                <ThemedText style={styles.greeting}>Good Morning Nihar,</ThemedText>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#003366',
        height: 250, // Increased height for better background coverage
        marginBottom: 20,
    },

    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        marginBottom: 20, // Reduced from 30 to move greeting up
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
});
