import React from 'react';
import { StyleSheet, View, ScrollView, Image, Dimensions } from 'react-native';
import { ThemedText, ThemedView } from '@/components/ui';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';

// Components
import {
    Header,
    WeatherCard,
    PromoBanner,
    ActionGrid,
    ManualSection,
    RateUsBanner
} from '@/components/home';

const { width } = Dimensions.get('window');

export default function Dashboard() {
    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                bounces={false}
            >
                <Header />

                {/* Weather Card overlaps the Header */}
                <View style={styles.weatherWrapper}>
                    <WeatherCard />
                </View>

                {/* Horizontal Banners Section */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={width - 20} // card width + gap
                    decelerationRate="fast"
                    contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
                    style={{ marginVertical: 12 }}
                >
                    <View style={{ width: width - 32 }}>
                        <Image
                            source={require('@/assets/images/Complete Profile Card.png')}
                            style={{
                                width: '100%',
                                height: 110,
                                borderRadius: 16
                            }}
                            resizeMode="stretch"
                        />
                    </View>
                    <View style={{ width: width - 32 }}>
                        <Image
                            source={require('@/assets/images/Complete Profile Card (1).png')}
                            style={{
                                width: '100%',
                                height: 110,
                                borderRadius: 16
                            }}
                            resizeMode="stretch"
                        />
                    </View>
                </ScrollView>

                {/* Grid Menu */}
                <ActionGrid />

                {/* Culture Manual */}
                <ManualSection title="Culture Manual" />

                {/* Complete Profile Banner Slider */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={width - 20}
                    decelerationRate="fast"
                    contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
                    style={{ marginVertical: 12 }}
                >
                    <View style={{ width: width - 32 }}>
                        <Image
                            source={require('@/assets/images/Complete Profile Card.png')}
                            style={{
                                width: '100%',
                                height: 110,
                                borderRadius: 16
                            }}
                            resizeMode="stretch"
                        />
                    </View>
                    <View style={{ width: width - 32 }}>
                        <Image
                            source={require('@/assets/images/Complete Profile Card (1).png')}
                            style={{
                                width: '100%',
                                height: 110,
                                borderRadius: 16
                            }}
                            resizeMode="stretch"
                        />
                    </View>
                </ScrollView>

                {/* Crop Diseases */}
                <ManualSection title="Crop Diseases" />

                {/* Rate Us */}
                <RateUsBanner />

                {/* Footer Illustration */}
                <View style={styles.footerContainer}>

                    <Image
                        source={require('@/assets/images/Group 13.png')}
                        style={styles.footerImage}
                        resizeMode="contain"
                    />
                </View>

                <View style={{ height: 80 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        paddingBottom: 20,
    },
    weatherWrapper: {
        marginTop: -78, // Moved slightly higher
        marginHorizontal: 16,
        zIndex: 10,
    },
    footerContainer: {
        marginTop: 20,
        alignItems: 'center',
        width: width,
        height: 150, // Adjust as needed
    },
    footerText: {
        color: '#5D9CEC',
        fontSize: 14,
        fontWeight: '600',
        marginTop: 40, // Position text within the wave graphic
        textAlign: 'center',
    },
    footerImage: {

        width: 360,
        height: 359.59814453125,

        opacity: 1,

        position: 'absolute',
        bottom: 0,
        zIndex: -1,
    },
});
