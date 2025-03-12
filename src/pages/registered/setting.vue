<template>
    <view class="bd-setting">
        <view class="bd-item dir-left-nowrap main-between cross-center">
            <text>手机号</text>
            <view @click="router('/pages/binding/binding')">
                <text>{{ userInfo && userInfo.mobile | setIphone }}</text>
                <image src="/static/image/icon/arrow-right.png" class="bd-arrow"></image>
            </view>
        </view>
        <!-- <view @click="router('/pages/registered/password')" class="bd-item dir-left-nowrap main-between cross-center">
            <text>登入密码</text>
            <view>
                <text>修改</text>
                <image src="/static/image/icon/arrow-right.png" class="bd-arrow"></image>
            </view>
        </view> -->
        <view class="bd-item dir-left-nowrap main-between cross-center">
            <!-- @click="setAvatar"-->
            <text>头像</text>
            <view class="cross-center">
                <button class="avatar-btn" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
                    <image class="bd-avatar" :src="userInfo.avatar"></image>
                </button>
                <image src="/static/image/icon/arrow-right.png" class="bd-arrow"></image>
            </view>
        </view>
        <view class="bd-item dir-left-nowrap main-between cross-center">
            <text>昵称</text>
            <view class="dir-left-nowrap main-between cross-center">
                <input style="text-align: right;" type="nickname" v-model="nickname" />
                <!-- <image src="/static/image/icon/arrow-right.png" class="bd-arrow"></image> -->
                <button class="update-btn" @click="updateNickname">保存</button>
            </view>
        </view>
        <view class="bd-item dir-left-nowrap main-between cross-center">
            <text>生日</text>
            <view class="dir-left-nowrap main-between cross-center">
                <picker mode="date" :value="birthday" @change="onBirthdayChange">
                    <view class="picker-text">{{ birthday || '请选择生日' }}</view>
                </picker>
                <button class="update-btn" @click="updateBirthday">保存</button>
            </view>
        </view>
        <view class="bd-btn" @click="logOut">退出登入</view>
    </view>
</template>

<script>
import { mapState } from 'vuex';
export default {
    name: "setting",

    computed: {
        ...mapState({
            userInfo: state => state.user.info
        })
    },
    filters: {
        setIphone(data) {
            return data && data.replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2');
        }
    },
    data() {
        return {
            nickname: '',
            birthday: ''
        }
    },
    onLoad() {
        this.nickname = this.userInfo.nickname;
        this.birthday = this.userInfo.birthday || '';
    },
    methods: {
        router(data) {
            console.log('router', data);
            uni.navigateTo({
                url: data
            })
        },
        logOut() {
            this.$request({
                url: this.$api.registered.logout,

            }).then(res => {
                if (res.code === 0) {
                    this.$store.dispatch('user/logout');
                    uni.navigateBack();
                }
            })
        },
        async updateAvatar(avatarUrl) {
            try {
                await this.$request({
                    url: this.$api.registered.avatar,
                    method: 'post',
                    data: { avatar: avatarUrl }
                });
                this.userInfo.avatar = avatarUrl;
                uni.showToast({
                    title: '头像更新成功',
                    icon: 'success'
                });
            } catch (error) {
                console.error('更新头像失败:', error);
            }
        },
        async updateNickname(e) {
            try {
                //console.log('update nickname', this.nickname);
                await this.$request({
                    url: this.$api.registered.nickName,
                    method: 'post',
                    data: { nickname: this.nickname }
                });
                this.userInfo.nickname = this.nickname;
                uni.showToast({
                    title: '昵称更新成功',
                    icon: 'success'
                });
            } catch (error) {
                console.error('更新昵称失败:', error);
            }
        },
        onBirthdayChange(e) {
            this.birthday = e.detail.value;
        },
        async updateBirthday() {
            try {
                await this.$request({
                    url: this.$api.registered.birthday,
                    method: 'post',
                    data: { birthday: this.birthday }
                });
                this.userInfo.birthday = this.birthday;
                uni.showToast({
                    title: '生日更新成功',
                    icon: 'success'
                });
            } catch (error) {
                console.error('更新生日失败:', error);
                uni.showToast({
                    title: '更新生日失败',
                    icon: 'none'
                });
            }
        },
        setAvatar() {
            let _this = this;
            uni.chooseImage({
                count: 1,
                sizeType: ['original', 'compressed'],
                sourceType: ['album', 'camera'],
                success(res) {
                    uni.uploadFile({
                        url: _this.$api.upload.file,
                        filePath: res.tempFilePaths[0],
                        name: 'file',
                        success(response) {
                            const avatarUrl = JSON.parse(response.data).data.url;
                            _this.updateAvatar(avatarUrl);
                        }
                    });
                }
            });
        },
        async onChooseAvatar(e) {
            let _this = this;
            const { avatarUrl } = e.detail;
            await uni.uploadFile({
                url: _this.$api.upload.file,
                filePath: avatarUrl,
                name: 'file',
                success(response) {
                    const remoteAvatarUrl = JSON.parse(response.data).data.url;
                    _this.updateAvatar(remoteAvatarUrl);
                }
            });
        }
    }
}
</script>

<style scoped lang="scss">
.bd-setting {
    padding: 0 24upx;
    background-color: #ffffff;
}

.bd-item {
    height: 100upx;
    font-size: 28upx;
    color: #353535;
    border-bottom: 2upx solid #f4f4f4;
}

.bd-arrow {
    width: 12upx;
    height: 22upx;
    margin-left: 20upx;
}

.bd-btn {
    text-align: center;
    height: 100upx;
    line-height: 100upx;
    position: fixed;
    bottom: 30upx;
    width: 702upx;
    color: #ffffff;
    border-radius: 16upx;
    box-shadow: 0 0 8upx rgba(0, 0, 0, .05);
    background-color: #353535;
}

.update-btn {
    text-align: center;
    height: 50upx;
    line-height: 50upx;
    margin-left: 20upx;
    color: #ffffff;
    border-radius: 16upx;
    font-size: 24upx;
    box-shadow: 0 0 8upx rgba(0, 0, 0, .05);
    background-color: #353535;
}

.picker-text {
    text-align: right;
    min-width: 200upx;
}

.avatar-btn {
    width: 80upx;
    height: 80upx;
    margin: 0;
    padding: 0;

    .bd-avatar {
        width: 80upx;
        height: 80upx;
    }
}
</style>