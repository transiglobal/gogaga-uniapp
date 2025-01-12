<template>
    <view class="app-attr">
        <view @click="alert">
            <slot name="button"></slot>
        </view>
       <view class="modal" v-if="display === 'block'"  @click="close" >
           <view class="safe-area-inset-bottom u-attr-fixed" >
               <view class="content" @click.native.stop="preventD">
                   <image src="/static/image/icon/close.png" class="close" @click="close"></image>
                   <view class="first dir-left-nowrap" :class="sign =='wholesale' ? 'no-border' : ''">
                       <view class="box-grow-0 img" @click.stop="clickImg">
                           <app-image :img-src="pic_url ? pic_url : goods.cover_pic" width="100%" height="100%"></app-image>
                       </view>
                       <view class="info">
                           <view class="dir-left-nowrap cross-center" :class="priceColor">
                               <view class="dir-left-nowrap cross-center">
                                   <view class="dir-left-nowrap cross-center" :style="{'color': theme.color}" v-if="(selectAttr && selectAttr.extra) || goods.extra">
                                       <view>{{selectAttr.extra ? selectAttr.extra.value + selectAttr.extra.name :
                                           goods.extra.value + goods.extra.name}}
                                       </view>
                                       <view v-if="!(goods.sign === 'integral_mall' && attrPrice == 0)">+</view>
                                   </view>
                                   <app-price :theme="theme" type="text-price-all" :price="attrPrice" :max="goods.level_show == 1 ? goods.price_member_max : goods.price_max" :min="goods.level_show == 1 ? goods.price_member_min : goods.price_min"></app-price>
                               </view>
                               <view v-if="goods.level_show === 1 && selectAttr">
                                   <app-member-mark :theme="theme"></app-member-mark>
                               </view>
                           </view>
                           <view class="stock">库存：{{attrNum}}</view>
                       </view>
                   </view>
                   <view class="second no-padding">
                        <view class="wholesale">
                            <view class="wholesale-attr-list" v-if="index != newAttrGroupList.length -1" v-for="(item, index) in newAttrGroupList" :key="index" :class="index == 0 && showAttrImg ? 'dir-top-nowrap' : 'dir-left-nowrap cross-center'">
                                <view class=" cross-center" :class="index == 0 && showAttrImg ? 'attr-group-pic-name' : 'position'">
                                    <view class="wholesale-attr-group t-omit-two">{{item.attr_group_name}}</view>
                                </view>
                                <scroll-view @scroll="scrollGet($event,index)" :scroll-left="item.scrollLeft" class="wholesale-attr-item" scroll-x="true">
                                    <view v-if="!(index == 0 && showAttrImg)" class="scroll-attr-group cross-center">
                                        <view class="wholesale-attr-group t-omit">{{item.attr_group_name.length > 10 ? item.less_attr_group_name : item.attr_group_name}}</view>
                                    </view>
                                    <view class="attr-name attr-background" :class="index == 0 && showAttrImg ? 'attr-pic-item' : ''" v-for="(attr, key) in item.attr_list" :key="key"
                                          :style="{'background-color': attr.active ? theme.background_o : '#F6F6F6','color': attr.active ? theme.color : '','border-color': attr.active ? theme.border : 'transparent'}"
                                          @click.stop="chooseAttr(index,attr,key)">
                                        <image mode="aspectFill" class="attr-cover-img" v-if="index == 0 && showAttrImg" :src="attr.pic_url ? attr.pic_url : goods.cover_pic"></image>
                                        <image class="cover-btn" @click.stop="previewCover(key,attr.active)" v-if="index == 0 && showAttrImg" src="/static/image/icon/cover.png"></image>
                                        <view :class="index == 0 && showAttrImg ? 'attr-pic-name main-center cross-center' : ''"><view class="t-omit-two">{{attr.attr_name}}</view></view>
                                        <view class="attr-number" :style="{'right':`${attr.length + 'rpx'}`,'background-color': theme.background}" v-if="index == 0 && attr.number > 0">{{attr.number}}</view>
                                    </view>
                                    <view class="attr-name attr-background" style="visibility: hidden">
                                    </view>
                                </scroll-view>
                                <view @click.stop="toBottom(index)" class="right-icon main-center cross-center">
                                    <view></view>
                                    <image src="/static/image/icon/right.png"></image>
                                </view>
                            </view>
                            <view class="wholesale-attr-group-list">
                                <view class="wholesale-attr-group" v-for="(item, index) in goodsAttr" :key="index">
                                   <view class="dir-left-nowrap">
                                        <view class="wholesale-attr-item main-between">
                                            <view class="dir-top-nowrap main-center attr-name t-omit">
                                                <view class="t-omit">{{item.attr_list[item.attr_list.length - 1].attr_name}}</view>
                                                <view class="attr-price">￥{{goods.level_show === 1 ? item.price_member : item.price}}</view>
                                            </view>
                                            <view class="dir-left-nowrap wholesale-number-box cross-center">
                                               <image :src="item.number <= 0 ? '/static/image/plugins/un-low.png' : '/static/image/plugins/low.png'" class="block box-grow-0 cross-center main-center" @click.stop="wholesaleNumberSub(index)">
                                               </image>
                                               <view class="wholesale-number-input box-grow-0 cross-center main-center">
                                                   <app-input height="60" type="number" v-model="item.number" defaultValue="0" paddingLeft="0" :center="true" @blur="wholesaleNumberBlur(index)" :focus="false" width="88"></app-input>
                                               </view>
                                               <image :src="item.number >= item.stock? '/static/image/plugins/un-add.png' : '/static/image/plugins/add.png'" class="block box-grow-0 cross-center main-center" @click.stop="wholesaleNumberAdd(index)"></image>
                                            </view>
                                        </view>
                                   </view>
                               </view>
                           </view>
                        </view>
                       <view v-if="chooseNumber" class="dir-left-nowrap number-box cross-center">
                           <view class="box-grow-1">数量</view>
                           <image :src="number <= 1 ? '/static/image/icon/can-be-reduced.png' : '/static/image/cart/can-be-reduced.png'" class="block box-grow-0 cross-center main-center" @click.stop="numberSub">
                           </image>
                           <view class="number-input box-grow-0 cross-center main-center">
                               <app-input type="number" v-model="number" paddingLeft="0" :center="true" @blur="numberBlur"
                                          :focus="false" width="88"></app-input>
                           </view>
                           <image src="/static/image/cart/can-be-added.png" class="block box-grow-0 cross-center main-center" @click.stop="numberAdd"></image>
                       </view>
                   </view>
                    <view v-if="sign ==='wholesale'" class="total">已选<text>{{totalNumber}}</text>件 总计<text>￥{{totalPrice > 0? totalPrice : '0.00'}}</text></view>
					<view v-if="goods.sell_time > 0">
						<app-sell-tip :time="goods.sell_time"></app-sell-tip>
					</view>
					<app-jump-button form>
                   <view class="three dir-left-nowrap">
                       <view class="bd-btn box-grow-1" v-if="cartShow"
                             :style="{'background': theme.background_s_gradient_btn,'color': theme.secondary_text}"
                             @click="cart">{{addText}}
                       </view>
                       <view v-if="is_show_buy" class="bd-btn box-grow-1  buy" :style="{'background-color': theme.background,'color': theme.main_text}" @click="buy">
                           {{buyText}}
                       </view>
                   </view>
				   </app-jump-button>
               </view>
           </view>
       </view>
        <app-preview-image v-if="showPreview" :cover_list="cover_list" :index="attrIndex" @change="closePreview"></app-preview-image>
    </view>
</template>

<script>
    import { mapState, mapGetters } from "vuex";
    import appPreviewImage from '@/components/basic-component/app-preview-image/app-preview-image.vue';
    import appPrice from "@/components/page-component/goods/app-price.vue";
    import appMemberMark from '@/components/page-component/app-member-mark/app-member-mark.vue';
    import appSellTip from '@/components/page-component/goods/app-sell-tip.vue';
    export default {
        name: "app-attr",
        components: {
            appPrice,
            appMemberMark,
			appSellTip,
            appPreviewImage
        },
        props: {
            goods: Object,
            attrGroupList: Array,
            attrCart: {
                type: Array,
                default() {
                    return [];
                }
            },
            cartShow: {
                type: [Boolean, Number],
                default() {
                    return true
                }
            },
            previewUrl: String,
            submitUrl: String,
            goodsId: {
                type:Number,
                default() {
                    return 0
                }
            },
            show: Number,
            buyText: {
                type: String,
                default() {
                    return '立即购买';
                }
            },
            plugin: {
                default: '',
            },
            theme: {
                type: Object,
            },
            chooseNumber: {
                type: Boolean,
                default: true,
            },
            noPay: {
                type: Boolean,
                default: false,
            },
            buyClick: {
                type: Boolean,
                default: false,
            },
            addText: {
                type: String,
                default: '加入购物车',
            },
            is_show_buy: {
                type: Boolean,
                default: true,
            },
            sign: {
                type: String
            },
            totalPrice: {
                type: String,
                default: '0.00',
            },
            totalNumber: {
                type: Number,
                default: 0,
            },
            discount: {
                type: Number,
                default: 0,
            },
            wholesaleType: {
                type: Number,
                default: 0,
            },
            attentionSign: {
                type: String
            }
        },
        data() {
            return {
                display: 'none',
                number: 1,
                pic_url: null,
                selectAttr: null,
                newAttrGroupList: null,
                showAttrImg: false,
                // 商品批发
                activeAttr: [],
                goodsAttr: [],
                showPreview: false,
                cover_list: [],
                attrIndex: 0,
            };
        },
        watch: {
            show() {
                if (this.display === 'block') {
                    this.selectAttr = null;
                    this.close();
                } else if (this.display === 'none') {
                    this.alert();
                }
            },
            newData: {
                handler() {
                    this.$emit('attr', this.newData)
                },
                immediate: true,
            },
            attrGroupList: {
                handler() {
                    this.newAttrGroupList = this.attrGroupList;
                    console.log(this.newAttrGroupList)
                    if (this.display == 'block') {
                        this.alert();
                    }
                },
                immediate: true
            },
            goods: {
                handler() {
                    if (this.display == 'block') {
                        this.alert();
                    }
                },
                immediate: true
            }
        },
        mounted() {
            this.pic_url = this.goods.attr_groups[0].attr_list[0].pic_url
            for(let attr of this.newAttrGroupList[0].attr_list) {
                this.cover_list.push({
                    pic_url: attr.pic_url ? attr.pic_url : this.goods.cover_pic,
                    name: attr.attr_name
                })
                if(attr.pic_url) {
                    this.showAttrImg = true;
                }
            }
            if(this.newAttrGroupList.length == 1) {
                this.goodsAttr = this.goods.attr;
            }else {
                for(let item of this.newAttrGroupList) {
                    let para = {
                        attr_group_name: '',
                        attr_group_id: '',
                        attr_id: '',
                        attr_name: ''
                    };
                    para.attr_group_name = item.attr_group_name
                    para.attr_group_id = item.attr_group_id
                    para.attr_id = item.attr_list[0].attr_id
                    para.attr_name = item.attr_list[0].attr_name
                    this.activeAttr.push(para)
                }
                for(let item of this.goods.attr) {
                    let same = true;
                    for(let i = 0;i < item.attr_list.length -1;i++) {
                        let first = {
                            attr_group_name: item.attr_list[i].attr_group_name,
                            attr_group_id: item.attr_list[i].attr_group_id,
                            attr_id: item.attr_list[i].attr_id,
                            attr_name: item.attr_list[i].attr_name
                        }
                        if(JSON.stringify(first) != JSON.stringify(this.activeAttr[i])) {
                            same = false;
                        }
                    }
                    if(same) {
                        this.goodsAttr.push(item)
                    }
                }
            }
        },
        methods: {
            preventD() {

            },
            closePreview(index) {
                if(index != this.attrIndex) {
                    let item = this.newAttrGroupList[0]
                    let attr = item.attr_list[index];
                    this.chooseAttr(0,attr,index);
                }
                this.showPreview = false;
            },
            previewCover(index,select) {
                if(!select) {
                    let item = this.newAttrGroupList[0]
                    let attr = item.attr_list[index];
                    this.chooseAttr(0,attr,index);
                }
                this.attrIndex = index;
                this.showPreview = true;
            },
            alert() {
                if (this.attrGroupList && this.attrGroupList.length === 0) {
                    return;
                }
                this.display = 'block';
            },
            scrollGet(e,index) {
                this.newAttrGroupList[index].scrollLeft = e.detail.scrollLeft;
                this.$forceUpdate();
            },
            toBottom(index) {
                this.$nextTick().then(() => {
                    this.newAttrGroupList[index].scrollLeft = 99999;
                    this.$forceUpdate();
                })
            },
            chooseAttr(index,attrItem,idx) {
                let that = this;
                console.log(index,attrItem,idx)
                console.log(this.activeAttr)
                for(let attr of that.newAttrGroupList[index].attr_list) {
                    attr.active = false;
                    if(attr.attr_id == attrItem.attr_id && attr.attr_name == attrItem.attr_name) {
                        attr.active = true;
                    }
                }
                if(index == 0) {
                    that.pic_url = attrItem.pic_url;
                    that.attrIndex = idx;
                }
                that.activeAttr[index].attr_id = attrItem.attr_id
                that.activeAttr[index].attr_name = attrItem.attr_name
                that.goodsAttr = [];
                for(let item of that.goods.attr) {
                    let same = true;
                    for(let i = 0;i < item.attr_list.length -1;i++) {
                        let first = {
                            attr_group_name: item.attr_list[i].attr_group_name,
                            attr_group_id: item.attr_list[i].attr_group_id,
                            attr_id: item.attr_list[i].attr_id,
                            attr_name: item.attr_list[i].attr_name
                        }
                        if(JSON.stringify(first) != JSON.stringify(this.activeAttr[i])) {
                            same = false;
                        }
                    }
                    if(same) {
                        that.goodsAttr.push(item)
                    }
                }
                that.$forceUpdate();
                that.count();
            },
            wholesaleNumberSub(index) {
                if(this.goodsAttr[index].number == 0) {
                    return  false;
                }
                this.goodsAttr[index].number--;
                if(this.goods.attr_groups.length == 1) {
                    this.pic_url = this.goodsAttr[index].pic_url;
                    this.attrIndex = index;
                }
                this.count(index);
            },
            wholesaleNumberAdd(index) {
                if(this.goodsAttr[index].number > this.goodsAttr[index].stock) {
                    this.goodsAttr[index].number = +this.goodsAttr[index].stock
                    uni.showToast({
                        title: '数量不得大于库存',
                        icon: 'none'
                    });
                }
                this.goodsAttr[index].number++;
                if(this.goods.attr_groups.length == 1) {
                    this.pic_url = this.goodsAttr[index].pic_url;
                    this.attrIndex = index;
                }
                this.count(index);
            },
            wholesaleNumberBlur(index) {
                if(+this.goodsAttr[index].number > +this.goodsAttr[index].stock) {
                    this.goodsAttr[index].number = +this.goodsAttr[index].stock
                    uni.showToast({
                        title: '数量不得大于库存',
                        icon: 'none'
                    });
                }
                this.count(index);
            },
            count(index) {
                let that =this;
                this.$emit('attrtap', {goods: that.goods, goodsAttr:that.goodsAttr});
                setTimeout(()=>{
                    that.selectAttr = that.goodsAttr[index];
                })
            },
            close() {
                this.display = 'none';
                this.$emit('close', false)
            },
            cart() {
                if (!this.submit()) {
                    return false;
                }
                let select_attr = this.selectAttr;
                if(this.totalNumber < this.goods.wholesaleGoods.rise_num) {
                    uni.showToast({
                        title: '至少采购' + this.goods.wholesaleGoods.rise_num + this.goods.unit,
                        image: '/static/image/plugins/tip.png',
                        duration: 1000
                    });
                    return false
                }
                let para = [];
                for(let item of this.goods.attr) {
                    if(item.number > 0) {
                        para.push(item)
                    }
                }
                this.$request({
                    url: this.$api.wholesale.cart,
                    data: {
                        attr:  JSON.stringify(para)
                    },
                    method:'post'
                }).then(response => {
                    this.display = 'none';
                    if (response.code === 0) {
                        for(let item of this.goods.attr) {
                            item.number = '0'
                        }
                        for(let item of this.goodsAttr) {
                            item.number = '0'
                        }
                        this.count();
                        uni.hideLoading();
                        uni.showToast({
                            title: '添加成功',
                            duration: 1000
                        });
                    }
                }).catch(response => {
                    this.display = 'none';
                })
            },
            buy() {
                // 判断登入
                if (!this.$user.isLogin()) {
                    this.$user.getInfo();
                    return;
                }
				if (this.goods.sell_time > 0) {
					this.rightTip();
					return ;
				}
                if (!this.submit()) return false;
                if (this.noPay) {
                    this.$emit('pay', this.number);
                    return;
                }
                if (this.buyClick) {
                    this.display = 'none';
                    this.selectAttr.number = this.number;
                    this.$emit('buyClick', this.selectAttr);
                    return false;
                }
                if(this.totalNumber < this.goods.wholesaleGoods.rise_num) {
                    this.$tips.showToast({
                        title: '至少采购' + this.goods.wholesaleGoods.rise_num + this.goods.unit,
						icon: 'none'
                    });
                    return false
                }
                let para = {};
                let mch_list = [{
                    mch_id: 0,
                    goods_list: []
                }];
				let value = 0;
                for(let item of this.goods.attr) {
                    if(item.number > 0) {
                       para = {
                            id: item.goods_id,
                            attr: [],
                            num: item.number,
                            cat_id: 0,
                            goods_attr_id: item.id
                        }
                        for(let attr of item.attr_list) {
                            let attrList = {
                                attr_id: attr.attr_id,
                                attr_group_id: attr.attr_group_id
                            }
                            para.attr.push(attrList)

                        }
                        mch_list[0].goods_list.push(para)
						value += item.number;
                    }
                }
				if (typeof this.goods.limit_buy !== 'undefined' && this.goods.limit_buy.status == 1 && this.goods.limit_buy.rest_number < value) {
					this.$tips.showToast({
						title: this.goods.limit_buy.text,
						icon: 'none'
					});
					return false;
				}
                let url = `/pages/order-submit/order-submit?mch_list=${JSON.stringify(mch_list)}`;
                if (this.submitUrl && this.previewUrl) {
                    url += `&preview_url=${encodeURIComponent(this.previewUrl)}&submit_url=${encodeURIComponent(this.submitUrl)}&plugin=${this.plugin}`;
                }
                uni.navigateTo({
                    url: url
                })
            },
            submit() {
                let select_attr = this.selectAttr;
                if(this.goods.sign === 'wholesale') {
                    return true;
                }
                if (!select_attr) {
                    uni.showToast({
                        title: '请先选规格',
                        icon: 'none'
                    });
                    return false;
                }
                if (select_attr.stock <= 0) {
                    uni.showToast({
                        title: '库存不足',
                        icon: 'none'
                    });
                    return false;
                }
                if (this.number <= 0) {
                    uni.showToast({
                        title: '数量不能为0',
                        icon: 'none'
                    });
                    return false;
                }
                if (!this.goods) {
                    return false;
                }

                return true;
            },
            clickImg() {
                if(this.pic_url) {
                    this.previewCover(this.attrIndex,true)
                }else {
                    // #ifdef MP
                    uni.previewImage({
                        current: 0,
                        urls: [this.goods.cover_pic]
                    });
                    // #endif
                    // #ifdef H5
                    this.$jwx.previewImage({
                        current: this.goods.cover_pic,
                        urls: [this.goods.cover_pic]
                    });
                    // #endif
                }
            },
			rightTip() {
				this.$goodsRemind(this.goods.template_message_list, this.goods.id);
			}
        },
        computed: {
            ...mapState({
                gConfig: state => state.gConfig,
            }),
            priceColor() {
                if (this.goods && this.goods.level_show === 1) {
                    return `member`;
                }
            },
            attrNum() {
                if (this.selectAttr) {
                    return this.selectAttr.stock;
                } else if (this.goods) {
                    return this.goods.goods_num;
                }  else {
                    return 0;
                }
            },
            attrPrice() {
                if (this.selectAttr) {
                    let price;
                    if (this.goods.level_show === 1) {
                        price = this.selectAttr.price_member
                    } else {
                        price = this.selectAttr.price;
                    }
                    if(this.selectAttr.number == 0) {
                        return 'undefined'
                    }
                    if(this.wholesaleType == 0) {
                        price = (price*(this.discount/10)).toFixed(2);
                        return price
                    }else {
                        price = (price - this.discount).toFixed(2);
                        return price
                    }
                } else {
                    return 'undefined';
                }
            },
            newData() {
                const { number, display, selectAttr } = this;
                return {
                    number,
                    display,
                    selectAttr
                }
            },
            ...mapGetters('iPhoneX', {
                boolEmpty: 'getBoolEmpty'
            }),
            ...mapGetters({
                userInfo: 'user/info',
            })
        }
    }

</script>

<style scoped lang="scss">
    .app-attr {
        background-color: #ffffff;
        .modal {
            background-color: rgba(0, 0, 0, 0.5);
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1603;
        }
        .content {
            width: 100%;
            background-color: #ffffff;
            border-radius: #{16rpx} #{16rpx} 0 0;
            .close {
                width: #{30rpx};
                height: #{30rpx};
                position: absolute;
                right: #{24rpx};
                top: #{24rpx};
                background-color: #ffffff;
            }
            .first {
                margin: 0 #{24rpx};
                border-bottom: #{1rpx} solid #e2e2e2;
                &.no-border {
                    border-bottom: 0;
                }
                .img {
                    width: #{200rpx};
                    height: #{200rpx};
                    border: #{4rpx} solid #ffffff;
                    border-radius: #{8rpx};
                    margin-top: #{-64rpx};
                    display: block;
                }
                .info {
                    margin: #{36rpx} 0 #{26rpx} #{24rpx};
                    font-size: $uni-font-size-import-two;
                    line-height: 1;
                    .stock {
                        font-size: $uni-font-size-weak-one;
                        color: $uni-general-color-two;
                        margin-top: #{18rpx};
                    }
                    view {
                        &:first-child {
                            margin-right: #{12rpx};
                        }
                    }
                    >.member {
                        color: #f39800;
                    }
                }
            }
            .second {
                max-height: #{650rpx};
                overflow-y: auto;
                overflow-x: hidden;
                padding: #{4rpx} #{24rpx};
                font-size: $uni-font-size-general-two;
                &.no-padding {
                    padding: 0;
                }
                .attr-group {
                    padding: #{32rpx} 0;
                    border-bottom: #{1rpx} solid #e2e2e2;
                    .attr-group-name {
                        color: $uni-general-color-one;
                        margin-bottom: #{20rpx};
                    }
                    .attr-item {
                        margin-right: #{20rpx};
                        padding: #{15rpx 24rpx};
                        border-radius: #{8rpx};
                        margin-bottom: #{20rpx};
                        &.attr-item-default {
                            background-color: #f2f2f2;
                            color: $uni-important-color-black;
                        }
                        &.active {
                            color: #ffffff;
                        }
                        &.attr_num_0 {
                            color: #cdcdcd;
                            background-color: #f7f7f7;
                        }
                    }
                }
                .number-box {
                    color: $uni-general-color-one;
                    height: #{124rpx};
                    .block {
                        width: #{60rpx};
                        height: #{60rpx};
                        margin: 0 #{4rpx};
                        &.disabled {
                            background-color: #fbfbfb;
                            color: $uni-general-color-two;
                        }
                    }
                    .number-input {
                        width: #{88rpx};
                        height: #{60rpx};
                        color: $uni-important-color-black;
                        font-size: $uni-font-size-general-one;
                        background-color: $uni-weak-color-two;
                    }
                }
            }
            .three {
                height: #{110rpx};
                width: 100%;
                padding: 20upx 24upx;
                font-size: $uni-font-size-general-one;
            }
        }
    }
    .buy {
        color: #ffffff;
        margin-left: 20upx;
    }
    .wholesale {      
        .wholesale-attr-list {
            min-height: #{88rpx};
            margin: 0 #{24rpx};
            border-bottom: #{1rpx} solid #e2e2e2;
            position: relative;
            &:first-of-type {
                border-top: #{1rpx} solid #e2e2e2;
            }
            .position {
                position: absolute;
                left: 0;
                top: #{2rpx};
                z-index: 10000;
                background-color: #fff;
                height: 99%;
            }
            .attr-group-pic-name {
                margin: 15rpx 0 0;
            }
            .wholesale-attr-group {
                max-width: #{200rpx};
                flex-shrink: 0;
                margin-right: #{4rpx};
                font-size: #{22rpx};
                color: #666666;
                background-color: #fff;
            }
            .right-icon {
                position: absolute;
                right: #{-24rpx};
                top: 0;
                height: 100%;
                padding-left: #{10rpx};
                width: #{50rpx};
                z-index: 10000;
                background-color: #fff;
                view {
                    height: #{40rpx};
                    width: #{3rpx};
                    background-color: #e2e2e2;
                    position: absolute;
                    left: 0;
                    top: 50%;
                    margin-top: #{-20rpx};
                }
                image {
                    height: #{22rpx};
                    width: #{16rpx};
                }
            }
            .wholesale-attr-item {
                height: 100%;
                width: 100%;
                white-space: nowrap;
                .scroll-attr-group {
                    padding: 0 16rpx;
                    max-width: 200rpx;
                    display: inline-block;
                    visibility: hidden;
                    .wholesale-attr-group {
                        height: #{44rpx};
                    }
                }
                .attr-name {
                    padding: 15upx 24upx;
                    border-radius: 10upx;
                    margin: 16upx 0 16upx 20upx;
                    font-size: 24upx;
                    border: 2upx solid transparent;
                    display: inline-block;
                    position: relative;
                    &.attr-pic-item {
                        padding: 0;
                        max-width: 222rpx;
                        padding-bottom: 15upx;
                        &:first-of-type {
                            margin-left: 0;
                        }
                        .attr-cover-img {
                            width: 218rpx;
                            height: 218rpx;
                            border-radius: 10rpx;
                        }
                        .cover-btn {
                            position: absolute;
                            top: 10rpx;
                            right: 10rpx;
                            width: 36rpx;
                            height: 36rpx;
                        }
                        >view {
                            padding: 15upx 24upx 0;
                            text-align: center;
                            white-space: normal;
                        }
                        .attr-pic-name {
                            //#ifdef MP-ALIPAY
                            height: #{64rpx};
                            //#endif
                            // #ifndef MP-ALIPAY
                            height: #{76rpx};
                            // #endif
                        }
                    }
                    .attr-number {
                        color: #fff;
                        position: absolute;
                        top: #{-15rpx};
                        height: #{30rpx};
                        line-height: #{26rpx};
                        border: #{2rpx} solid #fff;
                        padding: 0 #{10rpx}!important;
                        border-radius: #{15rpx};
                        font-size: #{20rpx};
                        z-index: 100;
                    }
                    &.attr-background {
                        background-color: #f2f2f2;
                        color: #353535;
                    }
                }
            }
        }
        .wholesale-attr-group-list {
            margin-top: #{20rpx};
            .wholesale-attr-group {
                margin-bottom: #{20rpx};
                .wholesale-attr-item {
                    padding: #{20rpx};
                    background-color: #f7f7f7;
                    width: 100%;
                    .attr-name {
                        width: 60%;
                        .attr-price {
                            color: #999999;
                            font-size: #{24rpx};
                        }
                    }
                    .wholesale-number-box {
                        color: $uni-general-color-one;
                        .block {
                            width: #{60rpx};
                            height: #{60rpx};
                            margin: 0 #{4rpx};
                            &.disabled {
                                background-color: #fbfbfb;
                                color: $uni-general-color-two;
                            }
                        }

                        .wholesale-number-input {
                            width: #{88rpx};
                            height: #{60rpx};
                            color: $uni-important-color-black;
                            font-size: $uni-font-size-general-one;
                            background-color: #fff;
                        }
                    }
                }
            }
        }
    }
    .total {
        width: 100%;
        height: #{80rpx};
        line-height: #{80rpx};
        text-align: right;
        padding: 0 24rpx;
        color: #353535;
        font-size: #{28rpx};
        border-top: #{1rpx} solid #e2e2e2;
        text {
            color: #ff4544;
        }
    }
    .u-attr-fixed {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        background-color: #ffffff;
    }
    .bd-btn {
        line-height: 70upx;
        text-align: center;
        font-size: 26upx;
        border-radius: 35upx;
    }
</style>
