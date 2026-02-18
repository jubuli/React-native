import React from 'react';
import { StyleSheet, View, TouchableOpacity, Dimensions } from 'react-native';
import { ThemedText } from '@/components/ui';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');



export default function RateUsBanner() {
    return (
        <View style={styles.container}>
            <View style={styles.contentContainer}>
                <View style={styles.textColumn}>
                    <ThemedText style={styles.title}>
                        Join us in revolutionizing aquaculture by sharing your experience with the Weather App app.
                    </ThemedText>

                    {/* Stars */}
                    <View style={styles.starsRow}>
                        {[1, 2, 3].map(i => <MaterialCommunityIcons key={i} name="star" size={24} color="#FFD700" />)}
                    </View>

                    <View style={styles.thumbsUpContainer}>
                        <MaterialCommunityIcons name="thumb-up" size={40} color="#FFD700" />
                    </View>

                    <ThemedText style={styles.feedbackText}>
                        Your feedback makes a difference!
                    </ThemedText>

                    <TouchableOpacity style={styles.rateButton}>
                        <ThemedText style={styles.buttonText}>Rate Us</ThemedText>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginVertical: 16,
        backgroundColor: '#EEF9BF', // Updated match
        borderRadius: 20,
        overflow: 'hidden',
        padding: 24,
    },
    contentContainer: {
        alignItems: 'center',
    },
    textColumn: {
        alignItems: 'center',
        width: '100%',
    },
    title: {
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#1A1A1A',
        marginBottom: 12,
        lineHeight: 22,
    },
    starsRow: {
        flexDirection: 'row',
        gap: 4,
        marginBottom: 10,
    },
    thumbsUpContainer: {
        marginVertical: 10,
    },
    feedbackText: {
        fontSize: 12,
        fontStyle: 'italic',
        color: '#556B2F',
        marginBottom: 16,
    },
    rateButton: {
        backgroundColor: '#0066CC',
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
