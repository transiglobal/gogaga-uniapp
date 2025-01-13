<template>
    <view class="mch-share" :class="{ model: is_share_model || is_poster_model }" @click="closeModel">
        <view @click="closeModel">
            <slot name="close"></slot>
        </view>
        <view v-if="is_poster_model" class="poster-share main-center" @click.stop="handleStop">
            <view class="poster-share-info">
                <view class="poster-head dir-top-nowrap cross-center" v-if="type === 'share' && detail">
                    <view class="poster-head-icon main-center">
                        <image :src="detail.cover_url"></image>
                    </view>
                    <image class="poster-head-bg" :src="detail.pic_url[0] ? detail.pic_url[0]['pic_url'] : ''"></image>
                    <view class="p-info dir-top-nowrap cross-center">
                        <view class="p-info-name t-omit">{{ detail.name }}</view>
                        <view class="p-info-place">
                            <text>商品:{{ detail.goods_count }}</text>
                            <text>已售:{{ detail.order_goods_count }}</text>
                        </view>
                    </view>
                    <view class="p-w dir-left-nowrap cross-center main-center" style="border-width: 0">
                        <image class="box-grow-0 p-w-icon" :src="detail.qr_code_url"></image>
                        <view class="dir-top-nowrap main-center">
                            <view class="p-w-code">长按识别小程序码</view>
                            <view class="p-w-show">查看更多精彩内容</view>
                        </view>
                    </view>
                </view>

                <view class="poster-wt dir-top-nowrap cross-center" v-if="type === 'detail' && detail">
                    <view class="t-omit-two wt-name">{{ detail.title }}</view>
                    <view class="dir-left-nowrap cross-center main-between" style="width: 100%">
                        <view class="wt-read">{{ detail.read_number }}人浏览</view>
                        <view class="wt-notice" :style="{ background: detail.tag.extra_attributes.color }">
                            {{ detail.tag.name }}
                        </view>
                    </view>
                    <view class="dir-left-nowrap cross-center wt-pic">
                        <image v-for="(pic, index) in detail.pic_url" v-if="index < 3" :src="pic.pic_url" :key="index">
                        </image>
                    </view>
                    <view class="dir-top-nowrap main-center cross-center">
                        <view class="wt-yellow-text">打开小程序阅读全文</view>
                        <image class="wt-yellow-icon" src="./image/weitao-detail-down.png"></image>
                    </view>
                    <view class="p-w dir-left-nowrap cross-center main-center">
                        <image class="box-grow-0 p-w-icon" :src="detail.qr_code_url"></image>
                        <view class="dir-top-nowrap main-center">
                            <view class="p-w-code">长按识别小程序码</view>
                            <view class="p-w-show">查看更多精彩内容</view>
                        </view>
                    </view>
                </view>
                <view class="poster-btn main-center cross-center" @click.stop="submitSave">
                    <view class="main-center cross-center" :style="{ background: getTheme.background_gradient_btn }">保存图片
                    </view>
                </view>
            </view>
        </view>
        <view :class="{ active: is_share_model }" class="share-end" @click.stop="closeModel"
            :style="{ height: is_share_model ? `calc(110rpx + ${getBoolEmpty.emptyHeight}rpx)` : 0 }">
            <view class="share-end-info dir-left-nowrap cross-center">
                <view class="box-grow-1 dir-left-nowrap cross-center main-center">
                    <view class="share-end-icon share-wechat" :style="{ backgroundColor: getTheme.color }">
                        <view class="hide"></view>
                    </view>
                    <!--  #ifdef MP -->
                    <view class="share-end-text">
                        <app-jump-button open_type="share">分享给好友</app-jump-button>
                    </view>
                    <!--  #endif -->
                    <!--  #ifdef H5 -->
                    <view class="share-end-text" @click="quickShare">
                        <app-jump-button open_type="share">分享给好友</app-jump-button>
                    </view>
                    <!--  #endif -->
                </view>
                <!--  #ifndef MP-BAIDU -->
                <view class="box-grow-0 share-end-line"></view>
                <view class="box-grow-1 dir-left-nowrap cross-center main-center" @click.stop="openPosterModel">
                    <view class="share-end-icon share-download" :style="{ backgroundColor: getTheme.color }">
                        <view class="hide"></view>
                    </view>
                    <view class="share-end-text">生成海报</view>
                </view>
                <!--  #endif -->
            </view>
            <view :style="{ height: `${getBoolEmpty.emptyHeight}rpx` }"></view>
        </view>
    </view>
</template>

<script>
import { mapGetters } from "vuex";

export default {
    name: "mch-share",
    props: {
        value: {
            type: Boolean,
            default: false,
        },
        detail: Object,
        type: String,//detail share
    },
    data() {
        return {
            iphone_h: 0,
            is_share_model: this.value,
            is_poster_model: false,
        }
    },
    watch: {
        value(newVal) {
            console.warn(newVal);
            this.is_share_model = newVal;
        }
    },
    computed: {
        ...mapGetters('mallConfig', {
            getTheme: 'getTheme',
        }),
        ...mapGetters('iPhoneX', {
            getBoolEmpty: 'getBoolEmpty'
        })
    },
    methods: {
        quickShare(e) {
            this.$emit('share', e);
        },
        openShareModel() {
            this.is_share_model = !this.is_share_model;
            this.$emit('input', this.is_share_model);
        },
        handleStop() {
        },
        openPosterModel() {
            this.is_poster_model = true;
            this.is_share_model = false;
            this.$emit('input', this.is_share_model);
        },
        closeModel() {
            this.is_share_model = false;
            this.is_poster_model = false;
            this.$emit('input', this.is_share_model);
        },

        submitSave() {
            this.closeModel();
            ////
            this.$showLoading({ text: '生成中' });
            this.$request({
                url: this.$api.mch[this.type === 'share' ? 'mch_poster' : 'weitao_poster'],
                data: Object.assign({
                    mch_id: this.detail.mch_id
                }, this.type === 'detail' ? { id: this.detail.id } : {})
            }).then(info => {
                this.$hideLoading();
                let { code, data, msg } = info;
                if (code === 0) {
                    this.$utils.batchSave(data.pic_url).then(() => {
                        uni.showToast({ title: '保存成功' });
                    });
                } else {
                    uni.showToast({ title: msg, icon: 'none' });
                }
            }).catch(() => {
                this.$hideLoading();
            })
        }
    }
}
</script>
<style scoped lang="scss">
.mch-share.model {
    position: fixed;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1601;
    top: 0;
    transition: all 0.5s ease;
}

.mch-share {
    .poster-share {
        position: fixed;
        top: 306rpx;
        width: 100%;
        z-index: 1601;

        .poster-share-info {
            width: 560rpx;

            .poster-head {
                width: 100%;
                height: 598rpx;
                position: relative;
                background: #FFFFFF;
                border-radius: 20rpx;
                overflow: hidden;

                .poster-head-icon {
                    position: absolute;
                    width: 100%;
                    top: 172rpx;
                    z-index: 200;

                    >image {
                        width: 120rpx;
                        height: 120rpx;
                        border-radius: 20rpx;
                        border: 3rpx solid #FFFFFF;
                    }
                }

                .poster-head-bg {
                    width: 100%;
                    height: 224rpx;
                }

                .p-info {
                    padding-top: 92rpx;
                    width: 512rpx;
                    border-bottom: 1px solid rgba(0, 0, 0, 0.1);

                    .p-info-name {
                        font-size: 32rpx;
                        color: #333333;
                    }

                    .p-info-place {
                        padding-top: 6rpx;
                        font-size: 24rpx;
                        color: #999999;
                        padding-bottom: 24rpx;
                    }

                    .p-info-place>text:first-child {
                        padding-right: 24rpx;
                    }
                }
            }

            .poster-wt {
                width: 100%;
                padding: 24rpx;
                background: #FFFFFF;
                border-radius: 20rpx;

                >view {
                    width: 100%;
                }

                .wt-name {
                    margin-top: 16rpx;
                    font-size: 28rpx;
                    color: #333333;
                    font-weight: bold;
                    margin-bottom: 10rpx;
                }

                .wt-read {
                    font-size: 28rpx;
                    color: #999999;
                }

                .wt-notice {
                    padding: 2rpx 16rpx;
                    color: white;
                    font-size: 24rpx;
                    border-radius: 6rpx;
                    background: linear-gradient(106deg, #FCC602 0%, rgba(252, 198, 2, 0.75) 100%);
                }

                .wt-pic {
                    margin-top: 20rpx;

                    >image {
                        height: 160rpx;
                        width: 160rpx;
                        display: block;
                        margin-right: 16rpx;
                        border-radius: 16rpx;
                    }

                    >image:last-child {
                        margin-right: 0;
                    }
                }

                .wt-yellow-text {
                    margin-top: 30rpx;
                    color: #FF812D;
                    font-size: 28rpx;
                }

                .wt-yellow-icon {
                    height: 35rpx;
                    width: 35rpx;
                    margin-top: 4rpx;
                    margin-bottom: 24rpx;
                }

            }

            .p-w {
                border-top: 1px solid rgba(0, 0, 0, 0.1);
                padding-top: 24rpx;

                .p-w-icon {
                    height: 124rpx;
                    width: 124rpx;
                    display: block;
                    margin-right: 24rpx;
                }

                .p-w-code {
                    font-size: 28rpx;
                    color: #333333;
                }

                .p-w-show {
                    padding-top: 6rpx;
                    font-size: 24rpx;
                    color: #999999;
                }
            }

            .poster-btn {
                height: 80rpx;
                width: 100%;
                color: white;
                font-size: 32rpx;
                margin-top: 24rpx;
                background: white;
                border-radius: 40rpx;

                >view {
                    height: 100%;
                    width: 100%;
                    border-radius: 40rpx;
                }
            }
        }
    }

    .share-end {
        position: fixed;
        bottom: 0;
        width: 100vw;
        background: white;
        z-index: 1602;
        transition: all 0.5s ease;
        visibility: hidden;
        opacity: 0;
        overflow: hidden;

        .share-end-info {
            height: 110rpx;

            >view {
                width: 50%;
                height: 100%;
            }

            .share-end-line {
                width: 1px;
                height: 40rpx;
                background: #cccccc;
            }

            .share-end-icon {
                background-size: 100% 100%;
                background-repeat: no-repeat;
                height: 50rpx;
                width: 50rpx;
                display: block;

                .hide {
                    height: 60rpx;
                    width: 60rpx;
                    border: 8rpx solid #FFFFFF;
                    position: absolute;
                    z-index: 10;
                    margin-left: -6rpx;
                    top: 22rpx;
                }
            }


            .share-wechat {
                background-image: url("./image/c-wechat.png");
            }

            .share-download {
                background-image: url("./image/c-download.png");
            }

            .share-end-text {
                margin-left: 20rpx;
                font-size: 28rpx;
                color: #333333;
            }
        }
    }

    .share-end.active {
        transition: height 0.5s ease;
        opacity: 1;
        visibility: visible;
        overflow: inherit;
    }
}
</style>