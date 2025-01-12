<template>
    <view class="style-seven dir-left-nowrap">
        <app-category-list
                @click="active"
                :list="list"
                activeBackground="#F7F7F7"
                inactiveBackground="#FFFFFF"
                mode="border"
                :noSetHeight="setHeight+'rpx'"
                :theme="theme"
        ></app-category-list>
        <scroll-view scroll-y class="right" :style="{height: `${setHeight}rpx`}">
           <view>
               <app-jump-button :open_type="list[activeIndex].advert_open_type"
                                :params="list[activeIndex].advert_params"
                                :url="list[activeIndex].advert_url">
                   <image class="advert_pic"
                          :src="list[activeIndex].advert_pic"
                          v-if="list[activeIndex].advert_pic"
                   ></image>
               </app-jump-button>
           </view>
            <view class="item" v-for="(item, key) in list[activeIndex].child" :key="key">
                <view class="top dir-left-nowrap main-between" :class="item.child && item.child.length > 0 ? 'margin': ''" @click="route_go(item.page_url)">
                    <text class="name t-omit">{{item.name}}</text>
                    <view class="icon dir-left-nowrap cross-center" >
                        <text class="more-text">更多</text>
                        <view class="icon-pic"></view>
                    </view>
                </view>
                <view class="item-child dir-top-nowrap" v-for="(a, i)  in item.child" :key="i" @click="getChild(key, i)">
                    <image :src="a.pic_url" class="pic_url"></image>
                    <text class="text t-omit" >{{a.name}}</text>
                </view>
            </view>
            <template v-if="list[activeIndex].child.length === 0 && list.length !== 0">
                <app-no-goods title="该分类下无相关内容哦~" background="#f7f7f7"></app-no-goods>
            </template>
        </scroll-view>
    </view>
</template>

<script>
    import appCategoryList from '../../components/page-component/app-category-list/app-category-list.vue';
    import appNoGoods from '../../components/page-component/app-no-goods/app-no-goods.vue';

    export default {
        name: "style-seven",
        components: {
            'app-category-list': appCategoryList,
            'app-no-goods': appNoGoods
        },
        props: [`list`, `activeIndex`, `setHeight`, `theme`],
        methods: {
            active({item}) {
                this.$emit('active', item);
            },
            route_go(data) {
                if (!data) return;
                uni.navigateTo({url: data});
            },
            getChild(key, i) {
                uni.navigateTo({url: this.list[this.activeIndex].child[key].child[i].page_url});
            },
            route_advert(data) {
                this.$emit('route_advert', data);
            }
        },
    }

</script>

<style scoped lang="scss">
    .style-seven {
        width: #{750upx};
    }
    .right {
        width: #{546rpx};
        background-color: "#F7F7F7";
    }
    .advert_pic {
        width: #{500rpx};
        height: #{184rpx};
        margin: #{20upx 24upx 0 24upx};
    }
    .item {
        width: #{500rpx};
        padding: #{20rpx} #{10rpx};
        background-color: #FFFFFF;
        margin: #{20rpx} auto 0;
        border-radius: #{6rpx};
        position: relative;;
        .item-child {
            display: inline-block;
            height: #{143rpx};
            width: #{160rpx};
            margin-top: #{20rpx};
            text-align: center;
            .pic_url {
                width: #{100rpx};
                height: #{100rpx};
            }
            .text {
                font-size: #{24rpx};
                // line-height: 1;
                white-space: nowrap;
                color: #999999;
                margin-top: #{10rpx};
                text-align: center;
            }
        }
    }
    .top {
        width: 100%;
        padding-left: #{21rpx};
        &.margin {
            margin-bottom: #{10rpx};
        }
    }
    .name {
        font-size: #{28rpx};
        color: #353535;
        width: 40%;
    }
    .icon {
        position: absolute;
        right: #{46rpx};
    }
    .more-text {
        font-size: #{26rpx};
        color: #999999;
        margin-left: #{16rpx};
    }
    .icon-pic {
        width: #{13rpx};
        height: #{22rpx};
        background-image: url("../../static/image/icon/arrow-right.png");
        background-size: 100% 100%;
        background-repeat: no-repeat;
        margin-left: #{24rpx};
    }
</style>