<template>
    <app-layout>
        <view v-if="!goods" class="u-goods-detail"></view>
        <template v-if="goods">
            <!--商品轮播图-->
            <app-goods-banner
                :pic-list="goods.pic_url"
                :share="goods.share"
                :goods_id="id"
                sign="mch"
                :video-url="goods.video_url"
            ></app-goods-banner>
            <view>
                <bd-info
                    :theme="getTheme"
                    :name="goods.name"
                    :subtitle="goods.subtitle"
                    :level-show="goods.level_show"
                    :flash-sale="flash_sale"
                    :price="goods.price"
                    :original-price="goods.original_price"
                    :price-max="goods.price_max"
                    :price-min="goods.price_min"
                    :price-member-max="goods.price_member_max"
                    :price-member-min="goods.price_member_min"
                    :sales="goods.sales"
                    :unit="goods.unit"
                    :is-sales="goods.is_sales"
                    :goods-id="goods.id"
                    :extra-quick-share="goods.extra_quick_share"
                    :app-share-pic="goods.app_share_pic"
                    :app-share-title="goods.app_share_title"
                    :poster-config="poster_config + `&goods_id=` + goods.id + `&mch_id=` + goods.mch_id"
                    :poster-generate="poster_generate + `&goods_id=` + goods.id + `&mch_id=` + goods.mch_id"
                    :has-poster-nav="true"
                    :share-url="poster + `&goods_id=` + goods.id + `&mch_id=` + goods.mch_id"
                    v-bind:goods="goods"
                    @share="hShareAppMessage"
                    :limit-buy="goods.limit_buy"
                    :min-number="goods.min_number"
                ></bd-info>
            </view>
            <!-- #ifdef APP-PLUS -->
            <template v-if="mch_store">
                <view class="shop-info dir-left-nowrap cross-center"
                      :clas="mch_store.distance ? 'shop-info-2' : 'shop-info-1'">
                    <image @click="navShop" class="box-grow-0" :src="mch_store.store.cover_url"></image>
                    <view @click="navShop" class="dir-top-nowrap box-grow-1">
                        <view class="store-name t-omit">{{ mch_store.store.name }}</view>
                        <view class="dir-left-nowrap">
                            <view class="store-num">商品数量: {{ mch_store.goods_count }}</view>
                            <view>已售: {{ mch_store.order_goods_count }}</view>
                        </view>
                    </view>
                    <view class="box-grow-0">
                        <view @click="navService" v-if="mch_setting.service_type != 0"
                              class="contain main-center cross-center dir-top-nowrap">
                            <image class="store-icon-contain"
                                   :src="mch_setting.web_service_pic ? mch_setting.web_service_pic : `../image/goods-contact.png`"></image>
                            <view class="store-contain">客服</view>
                        </view>
                        <view v-else class="main-center store-btn">
                            <view class="shop-btn" @click="navShop">进店逛逛</view>
                        </view>
                    </view>
                </view>
                <view v-if="mch_store.distance" class="shop-address dir-left-nowrap cross-top">
                    <view class="dir-top-nowrap box-grow-1">
                        <view class="address">{{ mch_store.store.address }}</view>
                        <view class="km">距离{{ mch_store.distance }}</view>
                    </view>
                    <view @click="navMap" class="box-grow-0 icon-address main-center">
                        <image src="../image/summary-address.png"></image>
                    </view>
                </view>
            </template>
            <!-- #endif -->
            <bd-xbc
                :coAttr="is_open"
                :attr-list="selectAttr && selectAttr.attr_list"
                :type="goods.type"
                :guarantee-title="goods.guarantee_title"
                :guarantee-pic="goods.guarantee_pic"
                :param_content="param_content"
                :param_name="goods.param_name"
                :services="goods.services"
                :attr-groups="goods.attr_groups"
                :goods-stock="goods.goods_stock"
                @openAttr="clickAttr()"
            ></bd-xbc>
            <bd-hc
                :integral="goods.goods_marketing_award.integral"
                :coupon="goods.goods_marketing_award.coupon"
                :card="goods.goods_marketing_award.card"
                :balance="goods.goods_marketing_award.balance"
                :theme="getTheme"
            ></bd-hc>
            <bd-kb
                :limit="goods.goods_marketing.limit"
                :express="goods.express"
                :shipping="goods.goods_marketing.shipping"
                :pickup="goods.goods_marketing.pickup"
            ></bd-kb>
            <bd-comments :goods-id="goods.id"></bd-comments>
            <view v-if="mch_store" class="s-n-info">
                <view class="dir-left-nowrap cross-center">
                    <image :src="mch_store.store.cover_url" class="box-grow-0"></image>
                    <view class="box-grow-1 t-omit s-name">{{ mch_store.store.name }}</view>
                    <view class="box-grow-0 s-jump" @click="navShop">进店逛逛</view>
                </view>
                <view class="s-n-address dir-left-nowrap cross-center main-between">
                    <view class="dir-left-nowrap cross-center box-grow-1">
                        <view class="n-icon box-grow-0"></view>
                        <view class="n-text t-omit" style="white-space:normal">{{ mch_store.store.address }}</view>
                    </view>
                    <view class="dir-left-nowrap cross-center box-grow-0" @click="mapPower" v-if="mch_store.distance">
                        <view class="n-num box-grow-0">距离您{{ mch_store.distance }}</view>
                        <view class="n-right box-grow-0"></view>
                    </view>
                </view>
                <view class="dir-left-nowrap main-between s-n-num cross-center">
                    <view class="dir-top-nowrap box-grow-1 cross-center">
                        <view class="s-label">{{mch_store.favorite_count}}</view>
                        <view class="s-value">关注人数</view>
                    </view>
                    <view class="box-grow-0 s-line"></view>
                    <view class="dir-top-nowrap box-grow-1 cross-center">
                        <view class="s-label">{{ mch_store.goods_count }}</view>
                        <view class="s-value">全部商品</view>
                    </view>
                    <view class="box-grow-0 s-line"></view>
                    <view class="dir-top-nowrap box-grow-1 cross-center">
                        <view class="s-label">{{ mch_store.order_goods_count }}</view>
                        <view class="s-value">已售出</view>
                    </view>
                </view>
                <view class="cross-center main-center s-n-btn">
                    <view v-if="mch_store.is_favorite == 1" class="s-gz dir-left-nowrap cross-center" @click="handleLove('cancel_favorite')">
                        <view class="s-icon s-gz-icon"></view>
                        <view>已关注</view>
                    </view>
                    <view v-else class="s-gz dir-left-nowrap cross-center" @click="handleLove('favorite')">
                        <view class="s-icon s-nogz-icon"></view>
                        <view>关注店铺</view>
                    </view>
                    <view class="s-lx dir-left-nowrap cross-center" @click="navService"
                          v-if="mch_setting.service_type > 0">
                        <view class="s-icon s-kf-icon"></view>
                        <view>联系客服</view>
                    </view>
                </view>
            </view>
            <bd-detail :detail="goods.detail"></bd-detail>
            <!--相关推荐-->

            <!-- 底部空格 -->
            <view class="safe-area-inset-bottom">
                <view class="u-bottom-height" :class="[uBottomHeight]"></view>
            </view>
            <!-- 底部按钮 -->
            <view v-if="is_open == 1" class="safe-area-inset-bottom u-bottom-fixed">
                <view v-if="full_reduce">
                    <app-goods-full-reduce
                        :theme="getTheme"
                        :full_reduce="full_reduce"
                    >
                    </app-goods-full-reduce>
                </view>
                <view v-if="goods.sell_time > 0">
                    <app-sell-tip :time="goods.sell_time" @changeTime="changeTime"></app-sell-tip>
                </view>
                <view class="bd-bottom dir-left-nowrap">
                    <view class="bd-back dir-top-nowrap main-center cross-center box-grow-0" @click="navShop">
                        <image class="bd-icon" src="../../../static/image/icon/icon-mch.png"></image>
                        <text>店铺</text>
                    </view>
                    <view class="bd-back dir-top-nowrap main-center cross-center box-grow-0" @click="back">
                        <image class="bd-icon" src="../../../static/image/icon/index.png"></image>
                        <text>首页</text>
                    </view>
                    <view class="bd-back dir-top-nowrap main-center cross-center box-grow-0" @click="favorite">
                        <image class="bd-icon"
                               :src="goods.favorite ? '../../../static/image/icon/icon-favorite-active.png' : '../../../static/image/icon/icon-favorite.png'"></image>
                        <text>收藏</text>
                    </view>
                    <view class="box-grow-1 dir-left-nowrap">
                        <view class="bd-btn" @click="clickAttr" :style="{'background': getTheme.background_gradient_btn,'color': getTheme.main_text,'opacity': '0.5'}" v-if="!goods.buy_goods_auth">
                            <app-jump-button :open_type="buy_goods_auth_link.open_type" :url="buy_goods_auth_link.new_link_url" :params="buy_goods_auth_link.params">
                                {{buy_goods_auth_text}}
                            </app-jump-button>
                        </view>
                        <template v-else-if="goods.goods_stock > 0 && !goods.is_finish_sell">
                            <view class="bd-button"
                                  v-if="goods.type !== 'form-goods'"
                                  :class="[leftTip]"
                                  :style="{'background': !goods || goods.buy_goods_auth ? getTheme.background_s_gradient_btn : '#999999','color': !goods || goods.buy_goods_auth ? getTheme.secondary_text : ''}"
                                  @click="clickAttr">
                                加入购物车
                            </view>
                            <view class="bd-button" v-if="!(isTip == 0 && goods.sell_time > 0)" :style="{width: goods.type !== 'form-goods' ? '50%' :'100%'}">
                                <app-jump-button form>
                                    <view
                                        :class="goods.type !== 'form-goods' ? '' : 'yuan'"
                                        :style="{'background': goods.buy_goods_auth ? getTheme.background_gradient_btn : '#999999','color': goods.buy_goods_auth ? getTheme.main_text : '', 'width': '100%'}"
                                        class="bd-btn-right box-grow-1" @click="buyClick"
                                    >{{ rightRemindText }}
                                    </view>
                                </app-jump-button>
                            </view>
                        </template>
                        <view v-else class="bd-btn" :class="[disableBtn]">{{ goods.is_finish_sell ? '商品已下架' : '已售罄' }}
                        </view>
                    </view>
                </view>
            </view>
            <!--快捷导航-->
            <app-quick-navigation></app-quick-navigation>
            <u-attr
                v-model="attrShow"
                :goods="goods"
                :theme="getTheme"
                :checked="selectAttr"
                @check="onAttr"
            >
                >
            </u-attr>
        </template>
        <app-close v-if="showClose" :mch_id="mch_id" :modal="false" @update="getMall"></app-close>
    </app-layout>
</template>

<script>
import {mapGetters, mapState} from "vuex";
import appGoodsBanner from "@/components/page-component/goods/app-goods-banner.vue";
import appGoodsFullReduce from "@/components/page-component/goods/app-goods-full-reduce";
import uAttr from '@/components/page-component/goods/u-attr.vue';
import bdInfo from '@/components/page-component/goods/bd-info';
import bdXbc from '@/components/page-component/goods/bd-xbc.vue';
import bdKb from '@/components/page-component/goods/bd-kb.vue';
import bdHc from '@/components/page-component/goods/bd-hc.vue';
import bdDetail from '@/components/page-component/goods/bd-detail.vue';
import bdComments from '@/components/page-component/goods/bd-comments.vue';
import appClose from '@/components/basic-component/app-close/app-close.vue';
import appSellTip from '@/components/page-component/goods/app-sell-tip.vue';
import goodsMixin from '@/core/goods-mixin.js';
import appGoodsRecommend from "@/components/page-component/app-goods-recommend/app-goods-recommend";
import appQuickNavigation from "@/components/page-component/app-quick-navigation/app-quick-navigation.vue";

export default {
    name: "goods",
    mixins: [goodsMixin],
    components: {
        appGoodsRecommend,
        appGoodsBanner,
        uAttr,
        appGoodsFullReduce,
        bdInfo,
        bdXbc,
        bdKb,
        bdHc,
        bdDetail,
        bdComments,
        appClose,
        appSellTip,
		appQuickNavigation
    },
    data() {
        return {
            showClose: false,
            is_open: 0,
            goods: null,
            full_reduce: null,
            selectAttr: null,
            comment_style: null,
            recommend_list: null,
            attrShow: false,
            id: 0,
            mch_id: 0,
            mch_store: null,
            mch_setting: null,
            flash_sale: null,
            poster: this.$api.mch.poster,
            poster_config: this.$api.mch.poster_config,
            poster_generate: this.$api.mch.poster_generate,
            param_content: [],
            disable: 'disable',
            is_gz: true,
			name: null,
			pic_url: null,
			app_share_title: null,
			app_share_pic: null,
        };
    },
    computed: {
        ...mapState({
            buy_goods_auth_link: state => state.mallConfig.mall.setting.buy_goods_auth_link,
            buy_goods_auth_text: state => state.mallConfig.mall.setting.buy_goods_auth_text,
            mall: state => state.mallConfig.mall,
            isListUnderlinePrice: state => state.mallConfig.mall.setting.is_list_underline_price,
            isTip: state => state.mallConfig.mall.setting.is_remind_sell_time
        }),
        ...mapState('gConfig', {
            iphone: (data) => {
                return data.iphone;
            },
            iphoneHeight: (state) => {
                return state.iphoneHeight;
            },
        }),
        ...mapGetters('mallConfig', {
            getTheme: 'getTheme',
        }),
        uBottomHeight() {
            if (this.full_reduce && this.goods && this.goods.sell_time > 0) {
                return 'u-bottom-height-2';
            } else if (this.full_reduce || (this.goods && this.goods.sell_time > 0)) {
                return 'u-bottom-height-1';
            } else {
                return 'u-bottom-height-0';
            }
        },
        leftTip() {
            let leftTip = '';
            if (!(this.isTip == 0 && this.goods && this.goods.sell_time > 0)) {
                leftTip = 'bd-btn-left';
            } else {
                leftTip = 'box-grow-1';
            }
            return leftTip;
        },
        disableBtn() {
            return this.goods && this.goods.is_finish_sell ? 'btn-finish-sell' : 'bd-oversell-btn';
        },
        remindParams() {
            if (!this.goods) {
                return {};
            }
            return {
                sell_time: this.goods.sell_time,
                goods_id: this.goods.id,
                template_message_list: this.goods.template_message_list,
                buy_text: '立即购买'
            };
        },
    },
    onLoad(options) {
        this.$commonLoad.onload(options);
        [this.mch_id, this.id] = [options.mch_id, options.id];
        this.getAddress();
        this.loadRecommend();
        // #ifdef MP-WEIXIN
        wx.showShareMenu({
            withShareTicket: true,
            menus: ['shareAppMessage', 'shareTimeline']
        })
        // #endif
    },
    onShow() {
        this.showClose = false;
        setTimeout(() => {
            this.showClose = true;
        })
    },
    // #ifdef MP-WEIXIN
    onShareTimeline() {
        return this.$shareTimeline({
            title: this.app_share_title ? this.app_share_title : this.name,
			imageUrl: this.pic_url[0].pic_url,
            query: {
                id: this.id,
                mch_id: this.mch_id,
            }
        });
    },
    // #endif
    // #ifdef MP
    onShareAppMessage() {
        return this.hShareAppMessage();
    },
    // #endif
    methods: {
        mapPower(){
            let {latitude, longitude, name, address} = this.mch_store.store;
            uni.openLocation({
                latitude: parseFloat(latitude),
                longitude: parseFloat(longitude),
                name: name,
                address: address,
            });
        },
        handleLove(value) {
            this.$request({
                url: this.$api.mch[value],
                method: 'POST',
                data: {
                    mch_id: this.mch_id,
                },
            }).then(info => {
                if(info.code === 0){
                    this.mch_store.is_favorite = value === 'favorite' ? 1 : 0;
                }
                uni.showToast({title: info.msg, icon: 'none'});
            })
        },
        hShareAppMessage(s = false) {
            return this.$shareAppMessage({
                title: this.goods.app_share_title ? this.goods.app_share_title : this.goods.name,
                imageUrl: this.goods.app_share_pic ? this.goods.app_share_pic : this.goods.pic_url[0].pic_url,
                path: '/plugins/mch/goods/goods',
                desc: this.goods.subtitle,
                params: {
                    id: this.id,
                    mch_id: this.mch_id,
                }
            }, s);
        },
        getMall(e) {
            this.is_open = e.is_open;
        },
        // setCoupon(index) {
        //     this.$set(this.goods.goods_coupon_center[index], 'is_receive', 1);
        // },
        getAddress() {
            const self = this;
            uni.getLocation({
                type: 'wgs84',
                success(res) {
                    self.getMch(res.latitude, res.longitude);
                },
                fail(e) {
                    self.getMch(0, 0);
                }
            });
        },

        getMch(latitude, longitude) {
            const self = this;
            self.$showLoading();
            self.$request({
                url: self.$api.mch.detail,
                data: {
                    id: self.mch_id,
                    latitude: latitude,
                    longitude: longitude,
                }
            }).then(info => {
                self.$hideLoading();
                if (info.code === 0) {
                    [self.mch_store, self.mch_setting] = [info.data.detail, info.data.mchSetting];
                    self.getDetail();
                } else {
                    uni.showModal({
                        title: '提示',
                        content: info.msg,
                        showCancel: false,
                        success: function (e) {
                            if (e.confirm) {
                                uni.navigateBack({delta: 1});
                            }
                        }
                    });
                }
            }).catch(() => {
                self.$hideLoading();
            })
        },

        getDetail() {
            this.$showLoading();
            this.$request({
                url: this.$api.mch.goods_detail,
                data: {
                    id: this.id,
                    mch_id: this.mch_id
                }
            }).then(e => {
                this.$hideLoading();
                if (e.code === 0) {
                    let {goods_activity, name, app_share_title, app_share_pic, pic_url} = e.data.detail;
                    this.goods = e.data.detail;
					this.name = name;
                    uni.setNavigationBarTitle({title: this.name});
					this.app_share_title = app_share_title;
					this.app_share_pic = app_share_pic;
					this.pic_url = pic_url;
                    // #ifdef H5
                    this.hShareAppMessage();
                    // #endif
                    let {param_content} = e.data.detail;
                    this.param_content = param_content;
                    if (goods_activity) {
                        this.full_reduce = goods_activity.full_reduce;
                    }
                    this.createCalendar();
                } else {
                    uni.showModal({
                        title: '提示',
                        content: e.msg,
                        showCancel: false
                    });
                }
            }).catch(() => {
                this.$hideLoading();
            });
        },

        loadRecommend() {
            const self = this;
            self.$request({
                url: self.$api.goods.new_recommend,
                data: {
                    goods_id: self.id,
                },
                method: 'get'
            }).then(info => {
                if (info.code === 0) {
                    this.comment_style = info.data.comment_style;
                    this.recommend_list = info.data.list;
                }
            });
        },

        navMap() {
            uni.openLocation({
                latitude: parseFloat(this.mch_store.store.latitude),
                longitude: parseFloat(this.mch_store.store.longitude),
                name: this.mch_store.store.name,
                address: this.mch_store.store.address,
            })
        },

        onAttr({item}) {
            this.selectAttr = item;
            this.checked = item;
        },

        navService() {
            if(this.mch_setting.service_type == 1) {
                uni.navigateTo({url: `/pages/web/web?url=` +  encodeURIComponent(this.mch_setting.web_service_url)});
            } else if(this.mch_setting.service_type == 2) {
                uni.makePhoneCall({phoneNumber: this.mch_store.store.mobile});
            }
        },

        navShop() {
            uni.redirectTo({url: `/plugins/mch/shop/shop?mch_id=` + this.mch_id});
        },

        back() {
            uni.redirectTo({
                url: '/pages/index/index'
            });
        },

        favorite() {
            this.goods.favorite ? this.goods.favorite = false : this.goods.favorite = true;
            this.$request({
                url: !this.goods.favorite ? this.$api.user.favorite_remove : this.$api.user.favorite_add,
                data: {
                    goods_id: this.goods.id,
                }
            }).then(e => {
                if (e.code !== 0) {
                    uni.showModal({
                        title: '提示',
                        content: e.msg,
                        showCancel: false
                    });
                }
            });
        },

        clickAttr() {
            if (!this.goods.buy_goods_auth) {
                uni.showToast({
                    title: '您暂无权限购买该商品',
                    icon: 'none'
                });
                return;
            }
            if (this.goods.type === 'ecard') {
                uni.showToast({
                    title: '虚拟商品不允许加入购物车',
                    icon: 'none'
                });
                return;
            }
            this.attrShow = true;
        },
        changeTime(time) {
            this.goods.sell_time = time;
        },
        buyClick() {
            if (this.goods.sell_time > 0) {
                this.rightTip();
            } else {
                this.clickAttr();
            }
        },
    },
}
</script>

<style scoped lang="scss">
    .goods-name {
        padding: #{24rpx};
        background-color: #ffffff;
        color: $uni-important-color-black;
        display: block;
    }

    .goods-subtitle {
        padding: #{24rpx};
        padding-top: 0;
        font-size: 24rpx;
        background-color: #ffffff;
        color: #999999;
    }


    .attr {
        padding: #{24rpx} 0;
        background-color: #f7f7f7;
    }

    .recommend {
        .recommend-title {
            margin: #{40rpx} 0 #{32rpx} 0;
            font-size: $uni-font-size-weak-one;
            color: $uni-general-color-two;

            .border {
                border-top: #{2rpx} solid #bbbbbb;
                height: 0;
                width: #{40rpx};
                margin: 0 #{24rpx};
            }

            image {
                width: #{24rpx};
                height: #{24rpx};
                display: block;
                margin-right: #{12rpx};
            }
        }
    }

    .shop-btn {
        height: #{64rpx};
        border: #{1px} solid #cdcdcd;
        color: #666666;
        background: #FFFFFF;
        width: #{146rpx};
        line-height: #{64rpx};
        border-radius: #{32rpx};
        text-align: center;
    }

    .bd-bottom {
        height: 110upx;
        width: 750upx;
        padding: 20upx 24upx;
    }
    .bd-back {
        width: 66upx;
        height: 100%;
        margin-right: 20upx;
        font-size: 20upx;
        color: #888888;
    }
    .bd-icon {
        width: 30upx;
        height: 30upx;
    }
    .bd-button {
        text-align: center;
        line-height: 70upx;
        font-size: 26upx;
        border-radius: 35upx;
        width: 50%;
    }
    .bd-btn-left {
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
    }
    .bd-btn-right {
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        border-top-right-radius: 35upx;
        border-bottom-right-radius: 35upx;
        color: #ffffff;
    }
    .bd-btn-right.yuan{
        border-top-left-radius: 35upx;
        border-bottom-left-radius: 35upx;
    }
    .bd-btn {
        color: #ffffff;
        width: 100%;
        text-align: center;
        line-height: 70upx;
        font-size: 26upx;
        border-radius: 35upx;
    }

    .comments {
        margin-bottom: #{20rpx};
        background-color: #ffffff;
    }

    .detail {
        background-color: #ffffff;

        image {
            width: 100%;
            height: #{80rpx};
            display: block;
        }
    }
    .shop-info-1 {
        border-radius: 15upx;
    }
    .shop-info-2 {
        border-radius: 15upx 15upx 0 0;
    }
    .shop-info {
        height: #{124rpx};
        color: #999999;
        font-size: #{24rpx};
        background: #FFFFFF;
        width: 702upx;
        margin: 24upx 24upx 0 24upx;
        > image {
            border-radius: #{8rpx};
            margin: 0 #{20rpx};
            height: #{80rpx};
            width: #{80rpx}
        }

        .store-name {
            line-height: 1.5em;
            font-size: #{32rpx};
            color: #353535;
            margin-bottom: #{16rpx};
        }

        .store-num {
            margin-right: #{32rpx};
        }

        .contain {
            width: #{152rpx};
            height: 100%;

            image {
                height: #{40rpx};
                width: #{40rpx};
                display: block;
            }

            view {
                margin-top: #{8rpx};
            }
        }

        .store-btn {
            margin: 0 #{20rpx};
        }
    }

    .shop-address {
        width: 702rpx;
        margin: 0 24upx 24upx 24upx;
        padding: 20upx;
        font-size: #{24rpx};
        background: #FFFFFF;
        border-radius: 0 0 15upx 15upx;
        .address {
            color: #666666;
            max-height: #{560rpx};
        }

        .km {
            color: #999999;
            margin-top:#{10rpx};
        }

        .icon-address {
            width: #{120rpx};
            border-left: 1px solid #e2e2e2;
        }

        image {
            height: #{32rpx};
            width: #{32rpx};
            display: block;
        }
    }

    .s-n-info {
        background: #FFFFFF;
        border-radius: 16#{rpx};
        margin: 24#{rpx} 24#{rpx} 0;
        padding: 24#{rpx};

        .s-n-address {
            margin-top: 20#{rpx};
            .n-icon {
                height: 32#{rpx};
                width: 32#{rpx};
                background-size: 100% 100%;
                background-image: url("data:image/png;base64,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");
                background-repeat: no-repeat;
            }
            .n-text {
                font-size: 24#{rpx};
                margin-left: 16#{rpx};
                margin-right: 30#{rpx};
                color: #999999;
            }
            .n-num {
                font-size: 22#{rpx};
                color: #333333;
                margin-right: 10#{rpx};
            }
            .n-right {
                width: 10#{rpx};
                height: 21#{rpx};
                background-size: 100% 100%;
                background-image: url("../../../static/image/icon/arrow-right.png");
                background-repeat: no-repeat;
            }
        }
        image {
            display: block;
            width: 70#{rpx};
            height: 70#{rpx};
            border-radius: 8#{rpx};
        }

        .s-name {
            margin-left: 20#{rpx};
            font-size: 32#{rpx};
            font-weight: 500;
            color: #333333;
            display: block;
        }

        .s-jump {
            font-size: 24#{rpx};
            font-weight: 400;
            color: #666666;
            padding: 8#{rpx} 20#{rpx};
            border-radius: 25#{rpx};
            border: 1px solid #CCCCCC;
        }

        .s-n-num {
            padding-top: 24#{rpx};

            .s-line {
                width: 2#{rpx};
                height: 56#{rpx};
                background-image: linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0));
            }

            .s-label {
                font-weight: bold;
                font-size: 28#{rpx};
                color: #333333;
            }

            .s-value {
                font-size: 20#{rpx};
                color: #999999;
            }
        }

        .s-n-btn {
            padding-top: 24#{rpx};
            font-size: 24#{rpx};
            font-weight: 400;
            color: #333333;

            > view {
                padding: 12#{rpx} 20#{rpx};
                border-radius: 30#{rpx};
                border: 1px solid #CCCCCC;
            }

            .s-lx {
                margin-left: 40#{rpx};
            }

            .s-icon {
                background-size: 100% 100%;
                height: 32#{rpx};
                width: 32#{rpx};
                margin-right: 12#{rpx};
                background-repeat: no-repeat;
                display: block;
            }

            .s-gz-icon {
                background-image: url("../image/goods-gz.png");
            }

            .s-nogz-icon {
                background-image: url("../image/goods-nogz.png");
            }

            .s-kf-icon {
                background-image: url("../image/goods-kf.png");
            }
        }
    }

    .text {
        color: #ffffff;
    }
    .goods-margin {
        margin-top: 20upx;
    }
    .u-bottom-height-0 {
        height: 110upx;
    }
    .u-bottom-height-1 {
        height: 190upx;
    }
    .u-bottom-fixed {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        z-index: 1602;
        background-color: #ffffff;
        box-shadow: 0 -1rpx 20rpx -15rpx #353535;
    }
    .bd-oversell-btn {
        background-color: #CDCDCD;
    }
	.btn-finish-sell {
		background: linear-gradient(to right, rgba(153, 153, 153, 1), rgba(153, 153, 153, 0.7)) ;
	}
    .u-bottom-height-2 {
        height: 270upx;
    }
    .bd-oversell-btn {
        background-color: #CDCDCD;
    }
</style>
