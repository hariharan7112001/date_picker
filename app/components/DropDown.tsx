import { Entypo } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import { Animated, FlatList, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type DropdownOption = {
  label: string;
  value: string;
};

interface CustomDropdownProps {
  options: DropdownOption[];
  selectedValue: string | null;
  placeholder?: string;
  onSelect: (value: string) => void;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  options,
  selectedValue,
  placeholder = 'Select...',
  onSelect,
}) => {
  const [visible, setVisible] = useState(false);
  const selectedOption = options.find(opt => opt.value === selectedValue);
  const rotateAnimation = useRef(new Animated.Value(0)).current;

  const toggleDropdown = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    
    Animated.timing(rotateAnimation, {
      toValue: visible ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
    
    setVisible(!visible);
  };

  const handleSelect = (value: string) => {
    onSelect(value);
    setVisible(false);
    
    Animated.timing(rotateAnimation, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const rotateInterpolation = rotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg']
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={toggleDropdown}
        activeOpacity={0.8}
      >
        <View style={styles.textContainer}>
          <Text style={styles.dropdownText}>
            {selectedOption ? selectedOption.label : placeholder}
          </Text>
        </View>
        <Animated.View style={{ transform: [{ rotate: rotateInterpolation }] }}>
          <Entypo name="chevron-down" size={20} color="#4B5563" />
        </Animated.View>
      </TouchableOpacity>

      {visible && (
        <View style={styles.dropdownList}>
          <FlatList
            data={options}
            keyExtractor={item => item.value}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.option}
                onPress={() => handleSelect(item.value)}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.optionText,
                  selectedValue === item.value && styles.selectedOptionText
                ]}>
                  {item.label}
                </Text>
                {selectedValue === item.value && (
                  <Entypo name="check" size={16} color="#4B5563" />
                )}
              </TouchableOpacity>
            )}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 1000,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 16,
    // borderRadius: 12,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    minWidth: 120,
    justifyContent: 'space-between',
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 6,
        },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: {
        elevation: 12,
      },
    }),
    borderColor: '#E5E7EB',
    borderWidth: 1,
  },
  textContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  dropdownText: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '600',
  },
  dropdownList: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: 'white',
    // borderRadius: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    maxHeight: 280,
    paddingVertical: 8,
    // ...Platform.select({
    //   ios: {
    //     shadowColor: "#000",
    //     shadowOffset: {
    //       width: 0,
    //       height: 8,
    //     },
    //     shadowOpacity: 0.4,
    //     shadowRadius: 8,
    //   },
    //   android: {
    //     elevation: 16,
    //   },
    // }),
    borderColor: '#E5E7EB',
    borderWidth: 1,
    zIndex: 1001,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F3F4F6',
  },
  optionText: {
    fontSize: 16,
    color: '#111827',
    flex: 1,
  },
  selectedOptionText: {
    color: '#4B5563',
    fontWeight: '600',
  },
});

export default CustomDropdown;
