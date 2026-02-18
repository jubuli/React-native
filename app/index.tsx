import React, { useState, useRef } from 'react';
import {
    View,
    TouchableOpacity,
    Dimensions,
    FlatList,
    NativeSyntheticEvent,
    NativeScrollEvent,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ThemedText, ThemedView } from '@/components/ui';
import { useRouter } from 'expo-router';
import { ONBOARDING_DATA } from '@/constants/mocks';
import { Palette } from '@/constants/theme';
import { styles } from '@/constants/index.styles';

const { width } = Dimensions.get('window');

const OnboardingWelcomeImage = require('@/assets/Group 23.png');
const OnboardingAdvisoryImage = require('@/assets/images/Group (1).png');
const OnboardingMarketImage = require('@/assets/images/Group 22.png');

export default function OnboardingScreen() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);
    const router = useRouter();

    const handleNext = () => {
        if (currentIndex < ONBOARDING_DATA.length - 1) {
            flatListRef.current?.scrollToIndex({
                index: currentIndex + 1,
                animated: true,
            });
        } else {
            router.replace('/(tabs)');
        }
    };

    const handleSkip = () => {
        router.replace('/(tabs)');
    };

    const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / width);
        setCurrentIndex(index);
    };

    const renderItem = ({ item, index }: { item: typeof ONBOARDING_DATA[0], index: number }) => {
        if (index === 0) {
            return (
                <View style={styles.content}>

                    <View style={styles.textContent}>
                        <ThemedText style={styles.welcomeText}>{item.title}</ThemedText>
                        <ThemedText style={styles.tagline}>{item.detail}</ThemedText>
                    </View>


                    <View style={styles.firstPageImageContainer}>
                        <Image
                            source={OnboardingWelcomeImage}
                            style={styles.fullIllustration}
                            resizeMode="cover"
                        />
                    </View>
                </View>
            );
        }

        if (index === 1) {
            return (
                <View style={styles.content}>
                    <View style={styles.textContent}>
                        <ThemedText style={styles.welcomeText}>{item.title}</ThemedText>
                        <ThemedText style={styles.tagline}>{item.detail}</ThemedText>
                    </View>

                    <View style={styles.firstPageImageContainer}>
                        <Image
                            source={OnboardingAdvisoryImage}
                            style={styles.fullIllustration}
                            resizeMode="cover"
                        />
                    </View>
                </View>
            );
        }

        if (index === 2) {
            return (
                <View style={styles.content}>

                    <View style={styles.textContent}>
                        <ThemedText style={styles.welcomeText}>{item.title}</ThemedText>
                        <ThemedText style={styles.tagline}>{item.detail}</ThemedText>
                    </View>


                    <View style={styles.firstPageImageContainer}>
                        <Image
                            source={OnboardingMarketImage}
                            style={styles.fullIllustration}
                            resizeMode="cover"
                        />
                    </View>
                </View>
            );
        }

        return (
            <View style={styles.content}>
                <View style={styles.textContent}>
                    <ThemedText style={styles.welcomeText}>{item.title}</ThemedText>
                    <ThemedText style={styles.tagline}>{item.detail}</ThemedText>
                </View>

                <View style={styles.illustrationSection}>
                    <View style={styles.placeholderIllustration}>
                        <MaterialCommunityIcons name={item.icon as any} size={150} color="#0062FF" style={{ opacity: 0.1 }} />
                        <ThemedText style={styles.imagePlaceholderText}>[Aquaculture Illustration]</ThemedText>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <ThemedView style={styles.container}>

            <View style={styles.statusBar} />
            <StatusBar style="dark" />

            <SafeAreaView style={styles.safeArea}>

                <View style={styles.pagerWrapper}>

                    <View style={styles.header}>
                        <TouchableOpacity
                            onPress={() => {
                                if (currentIndex > 0) {
                                    flatListRef.current?.scrollToIndex({ index: currentIndex - 1 });
                                }
                            }}
                            style={styles.backButton}
                        >
                            <MaterialCommunityIcons
                                name="arrow-left"
                                size={28}
                                color="black"
                                style={{ opacity: 1 }}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleSkip}>
                            <ThemedText style={styles.skipText}>SKIP</ThemedText>
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        ref={flatListRef}
                        data={ONBOARDING_DATA}
                        renderItem={renderItem}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onScroll={onScroll}
                        scrollEventThrottle={16}
                        keyExtractor={(item) => item.id}
                        bounces={false}
                        style={styles.flatList}
                    />
                </View>

                <View style={styles.floatingFooter}>
                    <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                        <ThemedText style={styles.nextButtonText}>
                            {ONBOARDING_DATA[currentIndex].buttonText}
                        </ThemedText>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </ThemedView>
    );
}
