import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View, Dimensions, TouchableOpacity, Image, ScrollView } from 'react-native';
import { ThemedText } from '@/components/ui';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const { width } = Dimensions.get('window');

export default function WeatherCard() {
    const colorScheme = useColorScheme();

    return (
        <View style={styles.cardContainer}>
            <View style={styles.topRow}>
                <View style={styles.dateInfo}>
                    <ThemedText style={styles.dateText}>Wednesday, 05 June 2024</ThemedText>
                    <ThemedText style={styles.locationText}>Jalandhar, Punjab, India</ThemedText>
                    <View style={styles.tempSection}>
                        <ThemedText style={styles.tempText}>32°</ThemedText>
                        <ThemedText style={styles.conditionText}>Sunny, Cloudy</ThemedText>
                        <ThemedText style={styles.humidityText}>Humidity 77%,</ThemedText>
                    </View>
                </View>
                <Image
                    source={require('@/assets/images/wethericon.png')}
                    style={styles.weatherIconLarge}
                    resizeMode="contain"
                />
            </View>

            {/* Forecast Row */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.forecastRow}
            >
                <ForecastItem day="Sun" temp="30°" image={require('@/assets/images/cloudicon.png')} />
                <ForecastItem day="Mon" temp="29°" image={require('@/assets/images/cloudicon2.png')} />
                <ForecastItem day="Tue" temp="31°" image={require('@/assets/images/cloudicon3.png')} />
                <ForecastItem day="Wed" temp="32°" image={require('@/assets/images/cloudicon4.png')} />
                <ForecastItem day="Thu" temp="--" />
                <ForecastItem day="Fri" temp="--" />
                <ForecastItem day="Sat" temp="--" />
            </ScrollView>

            <Link href="/weather" asChild>
                <TouchableOpacity style={styles.footerLink}>
                    <ThemedText style={styles.linkText}>Check More on Weather</ThemedText>
                    <MaterialCommunityIcons name="chevron-double-right" size={24} color="#007AFF" />
                </TouchableOpacity>
            </Link>
        </View>
    );
}

function ForecastItem({ day, temp, image }: { day: string; temp: string; image?: any }) {
    return (
        <View style={styles.forecastItem}>
            <View style={styles.iconContainer}>
                {image ? (
                    <Image source={image} style={styles.forecastIcon} resizeMode="contain" />
                ) : (
                    <View style={styles.placeholderIcon} />
                )}
            </View>
            <ThemedText style={styles.forecastTemp}>{temp}</ThemedText>
            <ThemedText style={styles.forecastDay}>{day}</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dateInfo: {
        flex: 1,
    },
    dateText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#111',
    },
    locationText: {
        fontSize: 12,
        color: '#BBB',
        marginTop: 2,
    },
    tempSection: {
        marginTop: 10,
    },
    tempText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#000',
        lineHeight: 48,
    },
    conditionText: {
        fontSize: 13,
        color: '#007AFF',
        fontWeight: '600',
    },
    humidityText: {
        fontSize: 12,
        color: '#BBB',
        marginTop: 2,
    },
    weatherIconLarge: {
        width: 120,
        height: 120,
    },
    forecastRow: {
        flexDirection: 'row',
        marginTop: 20,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        borderStyle: 'dashed',
        paddingVertical: 12,
        gap: 12, // Consistent gap for scrolling
    },
    forecastItem: {
        alignItems: 'center',
        width: 44,
        backgroundColor: '#FBFDFF', // Ultra light blue
        paddingVertical: 8,
        borderRadius: 8,
    },
    iconContainer: {
        width: 34,
        height: 34,
        backgroundColor: '#FFFFFF',
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
    forecastIcon: {
        width: 28,
        height: 28,
    },
    placeholderIcon: {
        width: 28,
        height: 28,
        backgroundColor: '#FFFFFF',
        borderRadius: 4,
    },
    forecastTemp: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#111',
    },
    forecastDay: {
        fontSize: 11,
        color: '#9CA3AF',
        marginTop: 2,
    },
    footerLink: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        paddingTop: 16,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        borderStyle: 'dashed',
    },
    linkText: {
        color: '#007AFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 8,
    },
});
