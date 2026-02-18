import React from 'react';
import { StyleSheet, View, Image, ScrollView, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { ThemedText } from '@/components/ui';
import { CARD_DATA, CardData } from '@/constants/mocks';

type ManualSectionProps = {
    title: string;
};



export default function ManualSection({ title }: ManualSectionProps) {
    return (
        <View style={styles.sectionContainer}>
            <View style={styles.headerRow}>
                <ThemedText type="subtitle" style={styles.title}>{title}</ThemedText>
                <TouchableOpacity>
                    <ThemedText style={styles.seeMore}>See More</ThemedText>
                </TouchableOpacity>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {CARD_DATA.map((item) => (
                    <CardItem key={item.id} item={item} />
                ))}
            </ScrollView>
        </View>
    );
}

function CardItem({ item }: { item: CardData }) {
    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image
                    source={item.image}
                    style={styles.cardImage}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.cardContent}>
                <ThemedText style={styles.dateText}>{item.date}</ThemedText>
                <ThemedText style={styles.descriptionText} numberOfLines={2}>
                    {item.description}
                </ThemedText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    sectionContainer: {
        marginVertical: 12,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    seeMore: {
        color: '#0061D5', // Theme blue
        fontSize: 14,
        fontWeight: '600',
    },
    scrollContent: {
        paddingHorizontal: 16,
        gap: 12,
    },
    card: {
        width: 240, // More compact width
        backgroundColor: '#FFF',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F0F0F0',
        marginBottom: 4,
    },
    imageContainer: {
        height: 120, // Reduced height to fit 226px section
        width: '100%',
        backgroundColor: '#F7F7F7',
    },
    cardImage: {
        width: '100%',
        height: '100%',
    },
    cardContent: {
        padding: 12,
    },
    dateText: {
        fontSize: 12,
        color: '#888',
        marginBottom: 4,
        fontWeight: '500',
    },
    descriptionText: {
        fontSize: 14,
        color: '#333',
        lineHeight: 18,
        fontWeight: '600',
    },
});
