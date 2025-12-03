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
  const { user, updateUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // 表单状态
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const [nickname, setNickname] = useState(user?.nickname || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [gender, setGender] = useState(user?.gender || null);
  const [birthday, setBirthday] = useState(user?.birthday || '');

  const [showGenderModal, setShowGenderModal] = useState(false);

  // 选择头像
  const handleSelectAvatar = async () => {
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

  // 保存更改
  const handleSave = async () => {
    if (!nickname.trim()) {
      Alert.alert('提示', '请输入昵称');
      return;
    }

    setSaving(true);

    try {
      const updatedProfile = {
        avatar,
        nickname: nickname.trim(),
        bio: bio.trim(),
        gender,
        birthday,
      };

      await userService.updateProfile(updatedProfile);
      updateUser(updatedProfile);

      Alert.alert('成功', '个人资料已更新', [
        { text: '确定', onPress: () => router.back() },
      ]);
    } catch (error) {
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
              placeholderTextColor={colors.text.light}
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
              placeholderTextColor={colors.text.light}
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
                color={colors.text.light}
              />
            </View>
          </TouchableOpacity>

          {/* 生日 */}
          <View style={styles.formItem}>
            <Text style={styles.formLabel}>生日</Text>
            <TextInput
              style={styles.formInput}
              value={birthday}
              onChangeText={setBirthday}
              placeholder="例如：1990-01-01"
              placeholderTextColor={colors.text.light}
              keyboardType="numbers-and-punctuation"
            />
          </View>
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
              {user?.createdAt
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
                  gender === option.id ? colors.primary : colors.text.secondary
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
    color: colors.text.light,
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
    color: colors.text.secondary,
    marginTop: 12,
  },
  section: {
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 20,
  },
  formItem: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 8,
  },
  formInput: {
    fontSize: 16,
    color: colors.text.primary,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 12,
    backgroundColor: colors.gray[50],
  },
  bioInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: colors.text.light,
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
    color: colors.text.primary,
  },
  selectPlaceholder: {
    color: colors.text.light,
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
    color: colors.text.secondary,
  },
  infoValue: {
    fontSize: 15,
    color: colors.text.primary,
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
    color: colors.text.primary,
    marginLeft: 16,
  },
  genderOptionLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
});