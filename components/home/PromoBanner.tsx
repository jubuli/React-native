import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import { ThemedText } from '@/components/ui';

const { width } = Dimensions.get('window');

type PromoBannerProps = {
    type: 'weather' | 'profile';
};

export default function PromoBanner({ type }: PromoBannerProps) {
    if (type === 'weather') {
        return (
            <View style={[styles.container, styles.weatherBackground]}>
                <View style={styles.contentContainer}>
                    <View style={styles.textColumn}>
                        <ThemedText style={styles.titleText}>
                            Get weather reports for your area. Turn on location.
                        </ThemedText>
                        <TouchableOpacity style={styles.actionButton}>
                            <ThemedText style={styles.buttonText}>Enable Location</ThemedText>
                        </TouchableOpacity>
                    </View>
                    <Image
                        source={require('@/assets/images/Group (1).png')}
                        style={styles.illustrationWeather}
                        resizeMode="contain"
                    />
                </View>
            </View>
        );
    }

    return (
        <View style={[styles.container, styles.profileBackground]}>
            <View style={styles.contentContainer}>
                <View style={styles.textColumn}>
                    <ThemedText style={styles.titleText}>
                        Complete Your Profile to help us know you better.
                    </ThemedText>
                    <TouchableOpacity style={styles.actionButton}>
                        <ThemedText style={styles.buttonText}>Complete Profile</ThemedText>
                    </TouchableOpacity>
                </View>
                <Image
                    source={require('@/assets/images/Group 20 (2).png')}
                    style={styles.illustrationProfile}
                    resizeMode="contain"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginVertical: 10,
        borderRadius: 20,
        overflow: 'hidden',
        padding: 20,
        minHeight: 140, // Ensure height matches design
        justifyContent: 'center',
    },
    weatherBackground: {
        backgroundColor: '#FFF8C5', // Light yellow match
    },
    profileBackground: {
        backgroundColor: '#E6F4FF', // Light blue match
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    textColumn: {
        flex: 1,
        paddingRight: 10,
    },
    titleText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2C3E50',
        marginBottom: 15,
        lineHeight: 22,
    },
    actionButton: {
        backgroundColor: '#0066CC', // Deep Blue
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    illustrationWeather: {
        width: 100,
        height: 100,
    },
    illustrationProfile: {
        width: 90,
        height: 90,
    },
});
