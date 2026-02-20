import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import YoutubePlayer from 'react-native-youtube-iframe';

type PlaylistItem = {
    title: string;
    videoId: string;
};

export default function VideoScreen() {
    const { videoId, playlist } = useLocalSearchParams<{ videoId?: string; playlist?: string }>();
    const insets = useSafeAreaInsets();

    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [laps, setLaps] = useState<number[]>([]);

    // Playlist state
    const [parsedPlaylist, setParsedPlaylist] = useState<PlaylistItem[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (playlist) {
            try {
                const arr = JSON.parse(playlist);
                if (Array.isArray(arr) && arr.length > 0) {
                    setParsedPlaylist(arr);
                }
            } catch (e) {
                console.error("Failed to parse playlist");
            }
        }
    }, [playlist]);

    const activeVideoId = parsedPlaylist.length > 0 ? parsedPlaylist[currentIndex]?.videoId : videoId;
    const activeVideoTitle = parsedPlaylist.length > 0 ? parsedPlaylist[currentIndex]?.title : 'Workout Video';

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (isRunning) {
            interval = setInterval(() => {
                setTime((prevTime) => prevTime + 10);
            }, 10);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const formatTime = (ms: number) => {
        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const centiseconds = Math.floor((ms % 1000) / 10);

        const pad = (num: number) => num.toString().padStart(2, '0');
        return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
    };

    const handleStartPause = () => {
        setIsRunning(!isRunning);
    };

    const handleLapReset = () => {
        if (isRunning) {
            setLaps(prev => [time, ...prev]);
        } else {
            setTime(0);
            setLaps([]);
        }
    };

    const handleNext = () => {
        if (currentIndex < parsedPlaylist.length - 1) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    if (!activeVideoId) return null;

    return (
        <View style={styles.container}>
            <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle} numberOfLines={1}>{activeVideoTitle}</Text>
                    {parsedPlaylist.length > 1 && (
                        <Text style={styles.headerSubtitle}>
                            Workout {currentIndex + 1} of {parsedPlaylist.length}
                        </Text>
                    )}
                </View>
                <View style={{ width: 40 }} /> {/* spacer for centering */}
            </View>

            <View style={styles.videoContainer}>
                <YoutubePlayer
                    height={250}
                    play={true}
                    videoId={activeVideoId}
                    initialPlayerParams={{
                        preventFullScreen: false,
                    }}
                />
            </View>

            {parsedPlaylist.length > 1 && (
                <View style={styles.playlistControlsRow}>
                    <TouchableOpacity
                        style={[styles.playlistNavBtn, currentIndex === 0 && styles.playlistNavBtnDisabled]}
                        onPress={handlePrevious}
                        disabled={currentIndex === 0}
                    >
                        <Ionicons name="play-skip-back" size={20} color={currentIndex === 0 ? "#666" : "#fff"} />
                        <Text style={[styles.playlistNavText, currentIndex === 0 && styles.playlistNavTextDisabled]}>Prev</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.playlistNavBtn, currentIndex === parsedPlaylist.length - 1 && styles.playlistNavBtnDisabled]}
                        onPress={handleNext}
                        disabled={currentIndex === parsedPlaylist.length - 1}
                    >
                        <Text style={[styles.playlistNavText, currentIndex === parsedPlaylist.length - 1 && styles.playlistNavTextDisabled]}>Next</Text>
                        <Ionicons name="play-skip-forward" size={20} color={currentIndex === parsedPlaylist.length - 1 ? "#666" : "#fff"} />
                    </TouchableOpacity>
                </View>
            )}

            <View style={styles.timerContainer}>
                <Text style={styles.timeText}>{formatTime(time)}</Text>

                <View style={styles.timerControls}>
                    <TouchableOpacity
                        style={[styles.timerBtn, styles.lapBtn]}
                        onPress={handleLapReset}
                    >
                        <Text style={styles.lapBtnText}>{isRunning ? 'Lap' : 'Reset'}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.timerBtn, isRunning ? styles.stopBtn : styles.startBtn]}
                        onPress={handleStartPause}
                    >
                        <Text style={isRunning ? styles.stopBtnText : styles.startBtnText}>
                            {isRunning ? 'Stop' : 'Start'}
                        </Text>
                    </TouchableOpacity>
                </View>

                <ScrollView style={styles.lapsList} showsVerticalScrollIndicator={false}>
                    {laps.map((lapTime, index) => (
                        <View key={index} style={styles.lapItem}>
                            <Text style={styles.lapText}>Lap {laps.length - index}</Text>
                            <Text style={styles.lapText}>{formatTime(lapTime)}</Text>
                        </View>
                    ))}
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    header: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 10,
    },
    headerTitleContainer: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    headerTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    headerSubtitle: {
        color: '#aaa',
        fontSize: 12,
        marginTop: 4,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    videoContainer: {
        marginBottom: 8,
    },
    playlistControlsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    playlistNavBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 20,
        gap: 8,
    },
    playlistNavBtnDisabled: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    playlistNavText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    playlistNavTextDisabled: {
        color: '#666',
    },
    timerContainer: {
        flex: 1,
        backgroundColor: '#1C1C1E',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 32,
        paddingHorizontal: 24,
        alignItems: 'center',
    },
    timeText: {
        fontSize: 64,
        fontWeight: '200',
        color: '#fff',
        fontVariant: ['tabular-nums'],
    },
    timerControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 32,
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    timerBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    startBtn: {
        backgroundColor: 'rgba(52, 199, 89, 0.15)',
        borderColor: 'rgba(52, 199, 89, 0.5)',
    },
    stopBtn: {
        backgroundColor: 'rgba(255, 59, 48, 0.15)',
        borderColor: 'rgba(255, 59, 48, 0.5)',
    },
    lapBtn: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    startBtnText: {
        color: '#34C759',
        fontSize: 18,
        fontWeight: '500',
    },
    stopBtnText: {
        color: '#FF3B30',
        fontSize: 18,
        fontWeight: '500',
    },
    lapBtnText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '500',
    },
    lapsList: {
        flex: 1,
        width: '100%',
    },
    lapItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#2C2C2E',
    },
    lapText: {
        color: '#fff',
        fontSize: 16,
        fontVariant: ['tabular-nums'],
    }
});
