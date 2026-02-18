import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatCard } from '@/components/weather';
import { Palette } from '@/constants/theme';
import { FORECAST_DATA } from '@/constants/mocks';

const { width } = Dimensions.get('window');



export default function WeatherScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#000" />
                </TouchableOpacity>
                <ThemedText style={styles.headerTitle}>WEATHER REPORT</ThemedText>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Main Weather Info */}
                <View style={styles.mainInfo}>
                    <ThemedText style={styles.dateText}>Wednesday, 05 June 2024</ThemedText>
                    <ThemedText style={styles.locationText}>Jalandhar, Punjab, India</ThemedText>

                    <View style={styles.weatherDisplay}>
                        <TouchableOpacity style={styles.navArrow}>
                            <MaterialCommunityIcons name="chevron-left" size={24} color="#007AFF" />
                        </TouchableOpacity>
                        <Image
                            source={require('@/assets/images/wethericon.png')}
                            style={{ width: 200, height: 130 }}
                            resizeMode="contain"
                        />

                        <TouchableOpacity style={styles.navArrow}>
                            <MaterialCommunityIcons name="chevron-right" size={24} color="#007AFF" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.tempContainer}>
                        <ThemedText style={styles.mainTemp}>32°</ThemedText>
                        <View style={styles.conditionContainer}>
                            <ThemedText style={styles.conditionText}>Sunny, Cloudy</ThemedText>
                            <ThemedText style={styles.humidityText}>Humidity 77%,</ThemedText>
                        </View>
                    </View>
                </View>



                <View style={styles.statsGrid}>
                    <StatCard
                        imageSource={require('@/assets/images/tempertureicon.png')}
                        title="Temperature"
                        min="26°C"
                        max="38°C"
                    />
                    <StatCard
                        imageSource={require('@/assets/images/humidityicon.png')}
                        title="Humidity"
                        min="74%"
                        max="80%"
                    />
                    <StatCard
                        imageSource={require('@/assets/images/rainfalliicon.png')}
                        title="Rainfall"
                        min="0mm"
                        max="5mm"
                    />
                    <StatCard
                        imageSource={require('@/assets/images/windspeed.png')}
                        title="Wind Speed"
                        min="20ms"
                        max="24ms"
                    />
                </View>
                {/* Forecast Header */}
                <View style={styles.forecastHeader}>
                    <TouchableOpacity style={styles.navArrowSmall}>
                        <MaterialCommunityIcons name="chevron-left" size={24} color="#007AFF" />
                    </TouchableOpacity>
                    <ThemedText style={styles.forecastTitle}>02 Jun - 08 Jun</ThemedText>
                    <TouchableOpacity style={styles.navArrowSmall}>
                        <MaterialCommunityIcons name="chevron-right" size={24} color="#007AFF" />
                    </TouchableOpacity>
                </View>
                {/* Forecast List */}
                <View style={styles.forecastList}>
                    {FORECAST_DATA.map((item) => (
                        <View key={item.id} style={styles.forecastItem}>
                            <View style={styles.forecastIcon}>
                                <Image source={item.image} style={{ width: 64, height: 64 }} resizeMode="contain" />
                            </View>
                            <View style={styles.forecastDetails}>
                                <ThemedText style={styles.forecastDate}>{item.day}</ThemedText>
                                <ThemedText style={styles.forecastCondition}>{item.condition}</ThemedText>
                                <ThemedText style={styles.forecastHumidity}>Humidity: {item.humidity}</ThemedText>
                            </View>
                            <ThemedText style={styles.forecastTemp}>{item.temp}</ThemedText>
                        </View>
                    ))}
                </View>
                <View style={{ height: 20 }} />
            </ScrollView>
        </SafeAreaView>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#F8F9FA',
    },
    backButton: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        textTransform: 'uppercase',
    },
    scrollContent: {
        paddingBottom: 20,
        paddingTop: 16,
    },
    mainInfo: {
        alignItems: 'center',
        marginTop: 10,
    },
    dateText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111',
        marginBottom: 4,
    },
    locationText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    weatherDisplay: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: 304,
        alignSelf: 'center',
        marginBottom: 10,
    },
    navArrow: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#E0F2FE',
        justifyContent: 'center',
        alignItems: 'center',
    },
    tempContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        marginBottom: 30,
    },
    conditionContainer: {
        alignItems: 'flex-start',
    },
    mainTemp: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#000',
        lineHeight: 40,
    },
    conditionText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#007AFF', // Blue color used in screenshot
        marginBottom: 2,
    },
    humidityText: {
        fontSize: 11,
        color: '#333',
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        gap: 16,
        marginBottom: 20,
    },

    forecastHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    navArrowSmall: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#E0F2FE', // Light blue
        justifyContent: 'center',
        alignItems: 'center',
    },
    forecastTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#000',
    },
    forecastList: {
        paddingHorizontal: 16,
    },
    forecastItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    forecastIcon: {
        width: 70,
        alignItems: 'center',
        marginRight: 12,
    },
    forecastDetails: {
        flex: 1,
        gap: 2,
    },
    forecastDate: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    forecastCondition: {
        fontSize: 12,
        color: '#007AFF',
        fontWeight: '500',
        marginTop: 2,
    },
    forecastHumidity: {
        fontSize: 11,
        color: '#999',
        marginTop: 2,
    },
    forecastTemp: {
        fontSize: 24,
        fontWeight: 'normal',
        color: '#000',
    },
});
