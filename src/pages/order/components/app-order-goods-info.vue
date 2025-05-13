<template>
    <view class="app-order-goods-info">
        <form-goods-time :value="goods.goods_attr.select_date"></form-goods-time>
        <view class='dir-left-nowrap item-box' :style="{ 'margin-bottom': isLastOne ? '24rpx' : 0 }">
            <image class='img box-grow-0' mode='aspectFill' :src='goods.pic_url'></image>
            <view class='box-grow-1'>
                <view class='goods-name' :style="{ '-webkit-line-clamp': type == 1 ? 2 : 1 }">{{ goods.name }}</view>
                <view class='dir-left-nowrap'>
                    <view class='attr box-grow-1' :style="{ '-webkit-line-clamp': type }">规格：
                        <text v-for='item in goods.attr_list' :key='item.id'>{{ item.attr_name }}</text>
                    </view>
                    <view class='box-grow-0 goods-num'>x{{ goods.num }}</view>
                </view>

                <view class='dir-left-nowrap'>
                    <view class='box-grow-1'></view>
                    <view class='box-grow-0' v-if="plugin == 'composition'">
                        <view class='main-right price delete-price'>￥{{ goods.total_price }}</view>
                    </view>
                    <view class='box-grow-0' v-else-if="plugin == 'weekly_buy'">
                        <view class='main-right price' style="color: #FF812D">
                            x{{ pluginData.extra.weekly_buy.week_number }}期</view>
                    </view>
                    <view class='box-grow-0 dir-left-nowrap' v-else>
                        <view v-if="pluginData && pluginData.exchange_list && pluginData.exchange_list.length"
                            class="price">{{ pluginData.exchange_list[pluginIndex].value }}{{ pluginData.price_name }}+
                        </view>
                        <view class='main-right price'>￥{{ pluginData.price_list ?
                            pluginData.price_list[pluginIndex].value : goods.total_price }}</view>
                    </view>
                </view>
                <view class="main-center cross-center form-g" @click.stop="toForm(goods)"
                    v-if="order && order.customization_status == 1">
                    {{ order.btn_name }}
                </view>
                <view class="composition-price" v-if="plugin == 'composition'">
                    搭配套餐价<text>￥{{ goods.total_price }}</text>
                </view>
            </view>
        </view>
    </view>
</template>
<script>
import formGoodsTime from '@/components/page-component/goods/form-goods-time.vue';
export default {
    name: 'app-order-goods-info',
    data() {
        return {}
    },
    props: {
        order: Object,
        goods: {
            type: Object,
            default: {}
        },
        plugin: {
            type: String,
            default: ''
        },
        isLastOne: {
            type: Boolean,
            default: true
        },
        pluginData: {
            type: Object,
            default: {}
        },
        pluginIndex: {
            type: Number,
            default: 0,
        },
        type: {
            type: Number,
            default: 1,
        },
        position: {
            type: String,
            default: 'order',
        },
        order_detail_id: [Number, String]
    },
    components: {
        formGoodsTime
    },
    methods: {
        toForm(e) {
            if (this.order_detail_id) {
                uni.navigateTo({
                    url: '/plugins/diy/detail/detail?order_detail_id=' + this.order_detail_id
                });
            }
        },
    }
}
</script>
<style scoped lang="scss">
.app-order-goods-info {
    font-size: 24rpx;
    width: 100%;

    .form-g {
        font-size: 26rpx;
        color: #333333;
        width: 136rpx;
        height: 51rpx;
        border: 1px solid #999999;
        border-radius: 28rpx;
        margin-top: 12rpx;
        margin-left: auto;
        line-height: 1;
    }

    .img {
        width: 160rpx;
        height: 160rpx;
        margin-right: 20rpx;
        flex-shrink: 0;
        border-radius: 10rpx;
    }

    .item-box {
        width: 100%;
        margin-bottom: 24rpx;
    }

    .label {
        color: $uni-general-color-two;
    }

    .price {
        color: $uni-important-color-black;

        &.delete-price {
            text-decoration: line-through;
        }
    }

    .composition-price {
        text-align: right;
        font-size: 22rpx;
        color: #999999;

        text {
            font-size: 28rpx;
            color: #353535;
            margin-left: 8rpx;
        }
    }

    .goods-num {
        font-size: $uni-font-size-weak-one;
        color: $uni-general-color-two;
        margin: 10rpx 0;
    }

    .attr {
        width: 450rpx;
        margin: 10rpx 0;
        color: $uni-general-color-two;
        font-size: $uni-font-size-weak-one;
        word-break: break-all;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;

        text {
            margin-right: 10rpx;
        }
    }

    .goods-name {
        color: $uni-important-color-black;
        font-size: $uni-font-size-general-two;
        word-break: break-all;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        white-space: normal;
    }
}
</style>