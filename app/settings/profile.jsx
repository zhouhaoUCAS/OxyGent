// app/settings/profile.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  ActionSheetIOS,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker from '@react-native-community/datetimepicker';

import { Button, Card, Loading, Modal } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';
import { useAuth } from '../../hooks';
import { userService } from '../../services';

const GENDER_OPTIONS = [
  { id: 'male', label: '男', icon: 'male' },
  { id: 'female', label: '女', icon: 'female' },
  { id: 'other', label: '其他', icon: 'transgender' },
];

export default function ProfileEditScreen() {
  const router = useRouter();
  const { user, updateProfile } = useAuth();

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // 表单状态
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const [nickname, setNickname] = useState(user?.nickname || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [gender, setGender] = useState(user?.gender || null);
  const [birthday, setBirthday] = useState(user?.birthday || '');

  const [showGenderModal, setShowGenderModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showWebDateInput, setShowWebDateInput] = useState(false);
  const [datePickerValue, setDatePickerValue] = useState(
    user?.birthday ? new Date(user.birthday) : new Date(1990, 0, 1)
  );

  // 选择头像
  const handleSelectAvatar = async () => {
    // 在 Web 平台上，直接调用图片选择
    if (Platform.OS === 'web') {
      await pickImage();
      return;
    }

    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          options: ['取消', '拍照', '从相册选择'],
          cancelButtonIndex: 0,
        },
        async (buttonIndex) => {
          if (buttonIndex === 1) {
            await takePhoto();
          } else if (buttonIndex === 2) {
            await pickImage();
          }
        }
      );
    } else {
      Alert.alert('选择头像', '', [
        { text: '拍照', onPress: takePhoto },
        { text: '从相册选择', onPress: pickImage },
        { text: '取消', style: 'cancel' },
      ]);
    }
  };

  // 拍照
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('提示', '需要相机权限才能拍照');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  // 从相册选择
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('提示', '需要相册权限才能选择图片');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  // 处理日期选择
  const handleDateChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    if (selectedDate) {
      setDatePickerValue(selectedDate);
      // 格式化为 YYYY-MM-DD
      const formatted = selectedDate.toISOString().split('T')[0];
      setBirthday(formatted);
    }
  };

  const handleDatePickerDismiss = () => {
    setShowDatePicker(false);
  };

  // Web 平台日期输入处理
  const handleWebDateInput = (dateString) => {
    if (dateString) {
      setBirthday(dateString);
      setDatePickerValue(new Date(dateString));
    }
    setShowWebDateInput(false);
  };

  // 保存更改
  const handleSave = async () => {
    if (!nickname.trim()) {
      Alert.alert('提示', '请输入昵称');
      return;
    }

    setSaving(true);

    try {
      // 更新数据库字段（执行 SQL 迁移后启用所有字段）
      const updatedProfile = {
        avatar_url: avatar || null,
        name: nickname.trim(),
        bio: bio.trim() || null,
        gender: gender || null,
        birthday: birthday || null, // 空字符串转为 null
      };

      try {
        await userService.updateProfile(user.id, updatedProfile);
      } catch (error) {
        // 如果用户资料不存在，尝试创建
        if (error.message.includes('不存在')) {
          await userService.createProfile({
            id: user.id,
            ...updatedProfile,
          });
        } else {
          throw error;
        }
      }

      // 更新本地状态时使用原字段名
      await updateProfile({
        avatar,
        nickname: nickname.trim(),
        bio: bio.trim(),
        gender,
        birthday,
      });

      Alert.alert('成功', '个人资料已更新', [
        { text: '确定', onPress: () => router.back() },
      ]);
    } catch (error) {
      console.error('保存个人资料错误:', error);
      Alert.alert('错误', error.message || '保存失败，请稍后重试');
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="编辑资料"
        showBack
        rightComponent={
          <TouchableOpacity onPress={handleSave} disabled={saving}>
            <Text style={[styles.saveButton, saving && styles.saveButtonDisabled]}>
              保存
            </Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 头像 */}
        <View style={styles.avatarSection}>
          <TouchableOpacity
            style={styles.avatarContainer}
            onPress={handleSelectAvatar}
          >
            {avatar ? (
              <Image source={{ uri: avatar }} style={styles.avatar} />
            ) : (
              <LinearGradient
                colors={colors.gradients.primary}
                style={styles.avatarPlaceholder}
              >
                <Ionicons name="person" size={40} color={colors.white} />
              </LinearGradient>
            )}
            <View style={styles.avatarBadge}>
              <Ionicons name="camera" size={16} color={colors.white} />
            </View>
          </TouchableOpacity>
          <Text style={styles.avatarHint}>点击更换头像</Text>
        </View>

        {/* 基本信息 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>基本信息</Text>

          {/* 昵称 */}
          <View style={styles.formItem}>
            <Text style={styles.formLabel}>昵称</Text>
            <TextInput
              style={styles.formInput}
              value={nickname}
              onChangeText={setNickname}
              placeholder="请输入昵称"
              placeholderTextColor={colors.textTertiary}
              maxLength={20}
            />
          </View>

          {/* 个性签名 */}
          <View style={styles.formItem}>
            <Text style={styles.formLabel}>个性签名</Text>
            <TextInput
              style={[styles.formInput, styles.bioInput]}
              value={bio}
              onChangeText={setBio}
              placeholder="介绍一下自己吧"
              placeholderTextColor={colors.textTertiary}
              multiline
              maxLength={100}
            />
            <Text style={styles.charCount}>{bio.length}/100</Text>
          </View>

          {/* 性别 */}
          <TouchableOpacity
            style={styles.formItem}
            onPress={() => setShowGenderModal(true)}
          >
            <Text style={styles.formLabel}>性别</Text>
            <View style={styles.selectValue}>
              <Text
                style={[
                  styles.selectText,
                  !gender && styles.selectPlaceholder,
                ]}
              >
                {gender
                  ? GENDER_OPTIONS.find((g) => g.id === gender)?.label
                  : '请选择'}
              </Text>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.textTertiary}
              />
            </View>
          </TouchableOpacity>

          {/* 生日 */}
          <TouchableOpacity
            onPress={() => {
              if (Platform.OS === 'web') {
                setShowWebDateInput(true);
              } else {
                setShowDatePicker(true);
              }
            }}
          >
            <View style={styles.formItem}>
              <Text style={styles.formLabel}>生日</Text>
              <View style={[styles.formInput, styles.formInputReadOnly]}>
                <Text style={birthday ? styles.formInputText : styles.formInputPlaceholder}>
                  {birthday || '请选择出生日期'}
                </Text>
                <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} />
              </View>
            </View>
          </TouchableOpacity>
        </Card>

        {/* 账号信息 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>账号信息</Text>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>邮箱</Text>
            <Text style={styles.infoValue}>{user?.email || '未绑定'}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>手机</Text>
            <Text style={styles.infoValue}>{user?.phone || '未绑定'}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>注册时间</Text>
            <Text style={styles.infoValue}>
              {user?.created_at
                ? new Date(user.created_at).toLocaleDateString('zh-CN')
                : user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString('zh-CN')
                : '-'}
            </Text>
          </View>
        </Card>

        {/* 保存按钮 */}
        <Button
          title="保存更改"
          onPress={handleSave}
          loading={saving}
          style={styles.submitButton}
        />

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* 性别选择弹窗 */}
      <Modal
        visible={showGenderModal}
        onClose={() => setShowGenderModal(false)}
        title="选择性别"
      >
        <View style={styles.genderOptions}>
          {GENDER_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.genderOption,
                gender === option.id && styles.genderOptionActive,
              ]}
              onPress={() => {
                setGender(option.id);
                setShowGenderModal(false);
              }}
            >
              <Ionicons
                name={option.icon}
                size={24}
                color={
                  gender === option.id ? colors.primary : colors.textSecondary
                }
              />
              <Text
                style={[
                  styles.genderOptionLabel,
                  gender === option.id && styles.genderOptionLabelActive,
                ]}
              >
                {option.label}
              </Text>
              {gender === option.id && (
                <Ionicons name="checkmark" size={24} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </Modal>

      {/* Web 平台日期选择弹窗 */}
      {Platform.OS === 'web' && (
        <Modal
          visible={showWebDateInput}
          onClose={() => setShowWebDateInput(false)}
          title="选择生日"
        >
          <View style={styles.webDateInputContainer}>
            <Text style={styles.webDateLabel}>请选择您的出生日期</Text>
            <TextInput
              type="date"
              style={styles.webDateInput}
              defaultValue={birthday || '1990-01-01'}
              onChange={(e) => {
                const dateValue = e.target?.value || e.nativeEvent?.text;
                if (dateValue) {
                  setBirthday(dateValue);
                }
              }}
              max={new Date().toISOString().split('T')[0]}
              min="1900-01-01"
            />
            <View style={styles.webDateButtons}>
              <Button
                title="取消"
                variant="outline"
                onPress={() => setShowWebDateInput(false)}
                style={styles.webDateButton}
              />
              <Button
                title="确定"
                onPress={() => setShowWebDateInput(false)}
                style={styles.webDateButton}
              />
            </View>
          </View>
        </Modal>
      )}

      {/* 日期选择器 */}
      {showDatePicker && Platform.OS !== 'web' && (
        <DateTimePicker
          value={datePickerValue}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          onTouchCancel={handleDatePickerDismiss}
          maximumDate={new Date()}
          minimumDate={new Date(1900, 0, 1)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  saveButton: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  saveButtonDisabled: {
    color: colors.textTertiary,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  avatarHint: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 12,
  },
  section: {
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 20,
  },
  formItem: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  formInput: {
    fontSize: 16,
    color: colors.text,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 12,
    backgroundColor: colors.gray[50],
  },
  formInputReadOnly: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  formInputText: {
    fontSize: 16,
    color: colors.text,
  },
  formInputPlaceholder: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  bioInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: colors.textTertiary,
    textAlign: 'right',
    marginTop: 4,
  },
  selectValue: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 12,
    backgroundColor: colors.gray[50],
  },
  selectText: {
    fontSize: 16,
    color: colors.text,
  },
  selectPlaceholder: {
    color: colors.textTertiary,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  infoLabel: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 15,
    color: colors.text,
  },
  submitButton: {
    marginTop: 8,
  },
  bottomSpacer: {
    height: 40,
  },
  genderOptions: {
    paddingVertical: 8,
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  genderOptionActive: {
    backgroundColor: colors.primary + '10',
  },
  genderOptionLabel: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    marginLeft: 16,
  },
  genderOptionLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  webDateInputContainer: {
    padding: 20,
  },
  webDateLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  webDateInput: {
    fontSize: 16,
    color: colors.text,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 12,
    backgroundColor: colors.gray[50],
    marginBottom: 20,
  },
  webDateButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  webDateButton: {
    flex: 1,
    marginHorizontal: 6,
  },
});