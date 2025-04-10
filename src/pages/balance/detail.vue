<template>
    <app-layout>
        <view class='balance-detail-head cross-center' v-if="detail">
            <view class='dir-left-nowrap cross-center'>
                <view class='box-grow-0 key'>交易金额</view>
                <view class='box-grow-1 value' :style="{ color: `${priceColor(detail.type == 1)}` }">
                    {{ priceSymbol(detail.type == 1, detail.money) }}</view>
            </view>
        </view>
        <view class='balance-detail'>
            <view class='dir-left-nowrap info' v-for="(item, index) in list" :key="index" v-if="item.text">
                <view class='box-grow-0 key'>{{ item.name }}</view>
                <view class='box-grow-1 value' :style="item.name == '交易单号' ? 'color: #3c63ff;' : ''"
                    @click="goDetail(item)">{{ item.text }}</view>
            </view>
        </view>
    </app-layout>
</template>

<script>

export default {
    name: "detail",
    data() {
        return {
            detail: null,
            list: [],
            order_id: '',
        }
    },
    onLoad(options) {
        this.$commonLoad.onload(options);
        const self = this;
        this.$showLoading({ title: `加载中` });
        self.$request({
            url: self.$api.balance.log_detail,
            data: {
                id: options.id,
            }
        }).then((info) => {
            if (info.code === 0) {
                this.detail = info.data.detail;
                this.order_id = info.data.order_id;
                const customDesc = JSON.parse(this.detail.custom_desc);
                this.list = [
                    {
                        name: '交易时间',
                        text: this.detail.created_at
                    },
                    {
                        name: '交易备注',
                        text: customDesc.remark ? customDesc.remark : '无'
                    },
                    {
                        name: '交易单号',
                        text: this.detail.order_no
                    },
                    {
                        name: '退款单号',
                        text: this.detail.order_refund_no
                    },
                ];
            }
            this.$hideLoading();
        }).catch((info) => {
            this.$hideLoading();
        })
    },
    methods: {
        goDetail(item) {
            if (item.name == '交易单号' && this.order_id) {
                uni.navigateTo({
                    url: `/pages/order/order-detail/order-detail?id=${this.order_id}`
                })
            }
        }
    },
}
</script>

<style scoped lang="scss">
$fontColor: #999999;

.balance-detail-head {
    background: #FFFFFF;
    height: 140rpx;
    font-size: 28rpx;
    padding: 0 24rpx;

    .key {
        color: $fontColor;
        margin-right: #{40}rpx;
    }

    .value {
        font-size: 38rpx;
        font-weight: bold;
    }

    .value.red {
        color: #ff4544;
    }

    .value.blue {
        color: #3fc24c;
    }
}

$line: #{1px} solid #ededed;

.balance-detail {
    background: #FFFFFF;
    font-size: 28rpx;
    border-top: $line;
    border-bottom: $line;
    padding: 40rpx 24rpx 8rpx;

    .info {
        margin-bottom: #{32}rpx;

        .key {
            color: $fontColor;
            margin-right: #{40}rpx;
        }

        .value {
            color: #666666;
        }
    }
}
</style>