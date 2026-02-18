import React from 'react';
import { View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import { ThemedText } from '@/components/ui/ThemedText';
import { Palette } from '@/constants/theme';

export type StatCardProps = {
    imageSource: ImageSourcePropType;
    title: string;
    min: string;
    max: string;
};

export function StatCard({ imageSource, title, min, max }: StatCardProps) {
    return (
        <View style={styles.statCard}>
            <View style={styles.statIconContainer}>
                <Image source={imageSource} style={{ width: 70, height: 70 }} resizeMode="contain" />
            </View>
            <ThemedText style={styles.statTitle}>{title}</ThemedText>
            <View style={styles.statValues}>
                <ThemedText style={styles.statLabel}>Min: {min}</ThemedText>
                <ThemedText style={styles.statLabel}>Max: {max}</ThemedText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    statCard: {
        width: '47%',
        backgroundColor: Palette.backgroundCard,
        borderRadius: 16,
        padding: 16,
        alignItems: 'flex-start',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 0, // removed bottom margin that might double up
    },
    statIconContainer: {
        marginBottom: 12,
        alignSelf: 'flex-start',
    },
    statTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Palette.textPrimary,
        marginBottom: 4,
    },
    statValues: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    statLabel: {
        fontSize: 11,
        color: '#9CA3AF',
    },
});
