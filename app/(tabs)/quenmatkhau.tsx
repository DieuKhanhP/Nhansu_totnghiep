import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, Text, TextInput, TouchableOpacity, View, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default (props :any) => {
    const router = useRouter();
	const [textInput1, onChangeTextInput1] = useState('');
	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					backgroundColor: "#FFFFFF",
					paddingTop: 10,
					paddingHorizontal: 20,
				}}>
				<View 
					style={{
						marginBottom: 41,
					}}>
					<View 
						style={{
							backgroundColor: "#FFFFFF",
							paddingVertical: 9,
							marginBottom: 10,
						}}>
						<TouchableOpacity onPress={() => router.back()}>
                            <Image
                                source={{ uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/JRsNEgkLk4/g9ucqllv_expires_30_days.png" }}
                                resizeMode="stretch"
                                style={{
                                width: 34,
                                height: 34,
                                marginBottom: 20,
                                }}
                            />
                            </TouchableOpacity>
						<Text 
							style={{
								color: "#000000",
								fontSize: 32,
								marginBottom: 20,
								width: 211,
							}}>
							{"Quên mật khẩu"}
						</Text>
						<Text 
							style={{
								color: "#8E8E93",
								fontSize: 16,
							}}>
							{"  Nhập địa chỉ email để nhận mã xác thực (OTP)"}
						</Text>
					</View>
					<View 
						style={{
							paddingBottom: 150,
							marginBottom: 10,
						}}>
						<TextInput
							placeholder={"Địa chỉ email "}
							value={textInput1}
							onChangeText={onChangeTextInput1}
							style={{
								color: "#8784AC",
								fontSize: 14,
								marginBottom: 25,
								backgroundColor: "#FFFFFF",
								borderColor: "#C6C5DE",
								borderRadius: 8,
								borderWidth: 1,
								paddingVertical: 14,
								paddingHorizontal: 13,
								shadowColor: "#0000000D",
								shadowOpacity: 0.1,
								shadowOffset: {
								    width: 0,
								    height: 1
								},
								shadowRadius: 2,
								elevation: 2,
							}}
						/>
						<TouchableOpacity 
							style={{
								alignItems: "center",
								backgroundColor: "#E0E0E2",
								borderRadius: 20,
								paddingVertical: 14,
								marginHorizontal: 4,
							}} onPress={()=>alert('Pressed!')}>
							<Text 
								style={{
									color: "#F8F7FF",
									fontSize: 14,
									fontWeight: "bold",
								}}>
								{"Gửi mã OTP"}
							</Text>
						</TouchableOpacity>
					</View>
					<View 
						style={{
							flexDirection: "row",
							justifyContent: "center",
						}}>
						<Text 
							style={{
								color: "#8E8E93",
								fontSize: 14,
								marginTop: 383,
								marginRight: 7,
							}}>
							{"Bạn nhớ mật khẩu ? "}
						</Text>
						<Text 
							style={{
								color: "#271BAC",
								fontSize: 14,
								marginTop: 383,
							}}>
							{"Quay lại đăng nhập"}
						</Text>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}