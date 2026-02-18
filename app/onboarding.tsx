import React from 'react';
import {
    StyleSheet,
    View,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ThemedText, ThemedView } from '@/components/ui';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
    const router = useRouter();

    const handleNext = () => {
        router.replace('/(tabs)');
    };

    return (
        <ThemedView style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => { }} style={styles.backButton}>
                        <MaterialCommunityIcons name="arrow-left" size={28} color="black" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleNext}>
                        <ThemedText style={styles.skipText}>SKIP</ThemedText>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View style={styles.content}>
                    <ThemedText style={styles.welcomeText}>Welcome to Weather App!</ThemedText>
                    <ThemedText style={styles.tagline}>
                        India's most reliable aquaculture app.
                    </ThemedText>

                    {/* Illustration Placeholder */}

                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                        <ThemedText style={styles.nextButtonText}>Next</ThemedText>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EAF9FF',
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingTop: 15,
    },
    backButton: {
        padding: 5,
    },
    skipText: {
        fontSize: 14,
        fontWeight: '800', // Bold SKIP text
        color: '#000',
        letterSpacing: 0.5,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 25,
    },
    welcomeText: {
        color: '#3498DB', // Specific blue for "Welcome" text
        fontSize: 18,
        fontWeight: '800',
        marginBottom: 10,
        textAlign: 'center',
    },
    tagline: {
        fontSize: 32, // Large bold tagline
        fontWeight: '900',
        color: '#1A1A1A',
        textAlign: 'center',
        lineHeight: 40,
        marginBottom: 20,
    },
    illustrationContainer: {
        flex: 1,
        width: '100%',
        justifyContent: 'flex-end', // Illustration sits lower
        alignItems: 'center',
    },
    placeholderIllustration: {
        width: width, // Bleeds to edges in the image
        height: '80%',
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
    },
    imagePlaceholderText: {
        fontSize: 12,
        color: '#3498DB',
        opacity: 0.6,
        marginTop: 10,
        fontWeight: 'bold',
    },
    footer: {
        paddingHorizontal: 25,
        paddingBottom: 40,
    },
    nextButton: {
        backgroundColor: '#0061D5', // Specific deep blue for the button
        width: '100%',
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    nextButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: '800',
    },
});
