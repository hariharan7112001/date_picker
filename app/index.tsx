// import DateTimePicker from '@react-native-community/datetimepicker';
// import React, { useState } from 'react';
// import { Alert, Button, Platform, Text, View } from 'react-native';

// const DatePickerExample = () => {
//   const [date, setDate] = useState(new Date());
//   const [show, setShow] = useState(false);
//   const [mode, setMode] = useState<'date' | 'time'>('date');

//   const onChange = (event: any, selectedDate?: Date) => {
//     const currentDate = selectedDate || date;
//     setShow(Platform.OS === 'ios');
//     setDate(currentDate);
//     console.log(currentDate);
//   };

//   const showMode = (currentMode: 'date' | 'time') => {
//     setMode(currentMode);
//     setShow(true);
//   };

//   // Function to get date values
//   const getDateValues = () => {
//     const year = date.getFullYear();
//     const month = date.getMonth() + 1; // getMonth() returns 0-11, so add 1
//     const day = date.getDate();
//     const hours = date.getHours();
//     const minutes = date.getMinutes();
//     const seconds = date.getSeconds();
    
//     // Format date as string
//     const formattedDate = date.toLocaleDateString();
//     const formattedTime = date.toLocaleTimeString();
//     const isoString = date.toISOString();
    
//     // Show the values in an alert
//     Alert.alert(
//       'Selected Date Values',
//       `Year: ${year}\nMonth: ${month}\nDay: ${day}\nHours: ${hours}\nMinutes: ${minutes}\nSeconds: ${seconds}\n\nFormatted Date: ${formattedDate}\nFormatted Time: ${formattedTime}\nISO String: ${isoString}`,
//       [{ text: 'OK' }]
//     );
    
//     // You can also return these values or use them in other ways
//     return {
//       year,
//       month,
//       day,
//       hours,
//       minutes,
//       seconds,
//       formattedDate,
//       formattedTime,
//       isoString,
//       dateObject: date
//     };
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <Text style={{ fontSize: 18, marginBottom: 20, textAlign: 'center' }}>
//         Current Selected Date: {date.toLocaleDateString()}
//       </Text>
      
//       <Button title="Show Date Picker" onPress={() => showMode('date')} />
//       {/* <Button title="Show Time Picker" onPress={() => showMode('time')} /> */}
      
//       <View style={{ marginTop: 20 }}>
//         <Button title="Get Date Values" onPress={getDateValues} />
//       </View>
      
//       {show && (
//         <DateTimePicker
//           value={date}
//           mode={mode}
//           display="default"
//           onChange={onChange}
//         />
//       )}
//     </View>
//   );
// };

// export default DatePickerExample;



// import AntDesign from '@expo/vector-icons/AntDesign';
// import React, { useState } from 'react';
// import { StyleSheet, Text, View } from 'react-native';
// import { Dropdown } from 'react-native-element-dropdown';

// interface Item {
//   label: string;
//   value: string;
// }

// const data: Item[] = [
//   { label: 'Item 1', value: '1' },
//   { label: 'Item 2', value: '2' },
//   { label: 'Item 3', value: '3' },
//   { label: 'Item 4', value: '4' },
// ];

// const DropdownComponent: React.FC = () => {
//   const [value, setValue] = useState<string | null>(null);

//   return (
//     <View style={styles.container}>
//       <Dropdown
//         style={styles.dropdown}
//         placeholderStyle={styles.placeholderStyle}
//         selectedTextStyle={styles.selectedTextStyle}
//         inputSearchStyle={styles.inputSearchStyle}
//         iconStyle={styles.iconStyle}
//         data={data}
//         search
//         maxHeight={300}
//         labelField="label"
//         valueField="value"
//         placeholder="Select item"
//         searchPlaceholder="Search..."
//         value={value}
//         onChange={(item: Item) => setValue(item.value)}
//         renderLeftIcon={() => (
//           <AntDesign style={styles.icon} color="black" name="safety" size={20} />
//         )}
//       />
//       <Text style={styles.selectedValueText}>Selected: {value}</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 16, justifyContent: 'center' },
//   dropdown: {
//     height: 50,
//     borderBottomColor: 'gray',
//     borderBottomWidth: 0.5,
//   },
//   placeholderStyle: { fontSize: 16 },
//   selectedTextStyle: { fontSize: 16 },
//   iconStyle: { width: 20, height: 20 },
//   inputSearchStyle: { height: 40, fontSize: 16 },
//   icon: { marginRight: 5 },
//   selectedValueText: { marginTop: 20, fontSize: 18 },
// });

// export default DropdownComponent;


import { useState } from 'react';
import CustomDropdown from './components/DropDown';

const genderOptions = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
];

function App() {
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  return (
    <CustomDropdown
      options={genderOptions}
      selectedValue={selectedGender}
      placeholder="Select Gender"
      onSelect={setSelectedGender}
    />
  );
}
    // onSelect={setSelectedGender}
  // />
// );

export default App;