<template>
    <view class="u-list" v-show="is_show_off">
        <!--分类-->
        <template v-if="showCat && catList.length > 1">
            <scroll-view scroll-x :style="{backgroundColor: catBgColor}"
                         style="margin-bottom: 12rpx"
                         scroll-with-animation
                         :scroll-left="scrollLeft"
                         v-bind:class="[theme, 'u-scroll-view', 'dir-left-nowrap']">
                <text
                    :id="`scroll-${index}`"
                    v-for="(item, index) in catList"
                    v-bind:key="index"
                    v-bind:class="[
                        catStyle === 2 && activeCurrent === index ?
                        'u-active-current-round'  :
                        catStyle === 1 && activeCurrent === index ?
                        'u-active-current': 'u-default-text',
                        catStyle === 2 ? 'u-current-round' : '',
                        'u-nav-item'
                    ]"
                    v-bind:style="catStyle === 2 && activeCurrent === index ? `background-color: ${tagColor ? tagColor : theme.background};color: ${catSelectedColor};`
                        : catStyle === 1 && activeCurrent === index  ? `color: ${catSelectedColor ? catSelectedColor : theme.color};border-color: ${tagColor ? tagColor : theme.border}`
                        : catStyle === 1 ? `color: ${catUnselectedColor}`: `color: ${catUnselectedColor}`"
                    v-on:click="changeNav(index)"
                >
                    {{ item.menuName }}
                </text>
            </scroll-view>
        </template>
        <!--商品列表-->
        <view v-bind:class="goodsListClass" v-bind:style="[cGoodsStyle]">
            <!--列表模式-->
            <template v-if="listStyle === -1 || (!listStyle && listStyle !== 0)">
               <block v-for="(goods, index) in goodsList" v-bind:key="index">
                    <view
                        v-bind:class="[goodsStyleObject, 'main-between', 'u-list-mode', 'dir-left-nowrap']"
                        hover-class="goods-hover-class"
                        :style="[styleBox]"
                        v-on:click.stop="router(goods)"
                    >
                        <view class="box-grow-0 u-left">
                            <!-- 售罄 -->
                            <view
                                v-if="isShowStock(goods)"
                                class="u-out-dialog"
                                :style="{borderRadius: calcPicRadius, borderTopLeftRadius: showGoodsTag == 1 ? 0 : `#{cBorderTop}rpx`}"
                              >
                                <image
                                    class="u-dialog-img"
                                    v-bind:src="sellOutPic"
                                ></image>
                            </view>
                            <!-- 角标 -->
                            <image
                                v-if="showGoodsTag == 1"
                                v-bind:class="[tagLeftTop, 'u-goods-tag']"
                                v-bind:src="goodsTagPicUrl"
                            ></image>
                            <!-- 商品封面图 -->
                            <app-image
                                :borderRadius="calcPicRadius"
                                width="220rpx"
                                height="220rpx"
                                v-bind:img-src="goods.cover_pic"
                                v-bind:mode="mode"
                            ></app-image>
                        </view>
                        <view class="box-grow-1 u-right dir-top-nowrap main-between">
                            <view
                                v-if="(isDIY && showGoodsName) || isShowGoodsName"
                                v-bind:class="[
                                    (goods.vip_card_appoint && goods.vip_card_appoint.discount) || ((goods.level_show === 1 || goods.level_show === 2) && goods.is_negotiable !== 1) ? 't-omit' : 't-omit-two',
                                    'box-grow-0', 'u-goods-name'
                                ]"
                            >
                                {{goods.name}}
                            </view>
                            <view class="box-grow-1 dir-left-nowrap cross-bottom">
                                <view class="box-grow-1">
                                    <view v-if="isShowMemPrice(goods)" class="u-price-margin">
                                        <app-member-price
                                            v-bind:price="goods.level_price"
                                            :theme="theme"
                                        ></app-member-price>
                                    </view>
                                   <view v-if="isShowVip(goods)" class="u-price-margin">
                                       <app-sup-vip
                                           v-bind:is_vip_card_user="goods.vip_card_appoint.is_vip_card_user"
                                           v-bind:discount="goods.vip_card_appoint.discount"
                                       ></app-sup-vip>
                                   </view>
                                    <view
                                        v-if="showGoodsPrice || isShowOriginalPrice(goods)"
                                        v-bind:class="goods.is_sales === 1 ? 'dir-left-nowrap main-left cross-center' : 'dir-top-nowrap'"
                                    >
                                        <view v-if="showGoodsPrice" class="u-goods-price" :style="{'color': theme.color}">
                                            <u-new-price v-if="goods.price_content" :list-style="listStyle" :price-content="goods.price_content"></u-new-price>
                                        </view>
                                        <text
                                            v-if="isShowOriginalPrice(goods)"
                                            style="font-size: 24rpx"
                                            v-bind:class="[goods.is_sales === 1 ? 'u-original-margin' : '', 'u-original-price']"
                                        >{{goods.original_price}}</text>
                                    </view>
                                    <view v-if="goods.is_sales === 1 && goods.is_negotiable !== 1" class="u-goods-sales">{{goods.sales}}</view>
                                </view>
                                <template v-if="isShowCart && goods.goods_stock !== 0 && goods.is_negotiable !== 1 || (isDIY && isShowBuyBtn(goods))">
                                    <view
                                        v-if="buyBtn === 'text'"
                                        v-on:click.stop="buyProduct(goods)"
                                        v-bind:style="goods.buy_goods_auth ? btnStyle : disabledBtn"
                                        v-bind:class="[buyBtnClass, 'u-text-btn']"
                                    >{{buyBtnText}}</view>
                                    <view
                                        v-else
                                        v-on:click.stop="buyProduct(goods)"
                                        :style="{'background-color': goods.buy_goods_auth ? theme.background: '#999999'}"
                                        v-bind:class="['u-cart-btn-icon', 'box-grow-0', 'u-cart-btn-icon-' + buyBtn]"
                                    ></view>
                                </template>
                            </view>
                        </view>
                    </view>
               </block>
           </template>
            <!--左右滑动-->
            <template v-else-if="listStyle === 0">
               <scroll-view scroll-x class="u-swipe-left-right  box-grow-0" :style="{paddingBottom: cPaddingLr === undefined ? '24rpx': 0}">
                   <view class="dir-left-nowrap" id="swipe-left-right">
                       <block v-for="(goods, index) in goodsList" v-bind:key="index">
                           <view :style="[styleBox]" v-bind:class="goodsStyleObject" hover-class="goods-hover-class" v-on:click.stop="router(goods)" class="u-goods" >
                               <view class="u-top">
                                   <!-- 售罄 -->
                                   <view
                                       v-if="isShowStock(goods)"
                                       class="u-out-dialog"
                                       :style="{borderRadius: calcPicRadius, borderTopLeftRadius: showGoodsTag == 1 ? 0 : `#{cBorderTop}rpx`}"
                                   >
                                       <image
                                           class="u-dialog-img"
                                           v-bind:src="sellOutPic"
                                       ></image>
                                   </view>
                                   <!-- 角标 -->
                                   <image
                                       :style="{'border-top-left-radius': cBorderTop + 'rpx'}"
                                       v-if="showGoodsTag == 1"
                                       v-bind:class="[tagLeftTop, 'u-goods-tag']"
                                       v-bind:src="goodsTagPicUrl"
                                   ></image>
                                   <!-- 商品封面图 -->
                                   <app-image
                                       :borderRadius="calcPicRadius"
                                       width="200rpx"
                                       height="200rpx"
                                       v-bind:img-src="goods.cover_pic"
                                       v-bind:mode="mode"
                                   ></app-image>
                               </view>
                               <view class="u-content-height dir-top-nowrap main-between">
                                   <view
                                       v-if="showGoodsName"
                                       v-bind:class="[textAlign, 'u-goods-name', 't-omit-two']"
                                   >
                                       {{goods.name}}
                                   </view>
                                   <view class="u-bottom">
                                       <view v-if="isShowMemPrice(goods)" v-bind:class="[pluginAlign, 'u-member-margin']">
                                           <app-member-price
                                               :theme="theme"
                                               v-bind:price="goods.level_price"
                                           ></app-member-price>
                                       </view>
                                       <view v-if="isShowVip(goods)" v-bind:class="[pluginAlign, 'u-member-margin']">
                                           <app-sup-vip
                                               v-bind:is_vip_card_user="goods.vip_card_appoint.is_vip_card_user"
                                               v-bind:discount="goods.vip_card_appoint.discount"
                                           ></app-sup-vip>
                                       </view>
                                       <view
                                           v-if="showGoodsPrice || isShowOriginalPrice(goods)"
                                           v-bind:class="[textAlign, 'dir-top-nowrap']"
                                       >
                                           <view v-if="showGoodsPrice" class="u-goods-price" :style="{'color': theme.color}">
                                               <u-new-price v-if="goods.price_content" :list-style="listStyle" :price-content="goods.price_content"></u-new-price>
                                           </view>
                                           <text
                                               v-if="isShowOriginalPrice(goods)"
                                               class="u-original-price"
                                               style="font-size: 20rpx"
                                           >{{goods.original_price}}</text>
                                       </view>
                                   </view>
                               </view>
                           </view>
                       </block>
                   </view>
               </scroll-view>
           </template>
            <!--一行一个-->
            <template v-else-if="listStyle === 1">
               <block v-for="(goods, index) in goodsList" v-bind:key="index">
                   <view :style="[styleBox]" hover-class="goods-hover-class" v-bind:class="goodsStyleObject" v-on:click.stop="router(goods)" class="u-one-per-line" >
                       <view class="u-top">
                            <!-- 售罄 -->
                            <view v-if="isShowStock(goods)" class="u-out-dialog"
                                  :style="{borderRadius: calcPicRadius, borderTopLeftRadius: showGoodsTag == 1 ? 0 : `#{cBorderTop}rpx`}"
                              >
                                <image class="u-dialog-img" v-bind:src="sellOutPic"></image>
                            </view>
                            <!-- 角标 -->
                            <image
                                v-if="showGoodsTag == 1"
                                :style="{'border-top-left-radius': cBorderTop + 'rpx'}"
                                v-bind:class="[tagLeftTop, 'u-goods-tag']"
                                v-bind:src="goodsTagPicUrl"
                            ></image>
                            <!-- 商品封面图 -->
                            <app-image
                                :borderRadius="calcPicRadius"
                                width="100%"
                                v-bind:img-src="goods.cover_pic"
                                v-bind:height="coverPicHeight"
                                v-bind:mode="mode"
                            ></app-image>
                       </view>
                       <view v-if="showGoodsName" v-bind:class="[textAlign, 'u-goods-name', 't-omit-two']" >
                           {{goods.name}}
                       </view>
                       <view class="u-bottom dir-left-nowrap cross-center">
                           <view :style="{'color': theme.color}" class="box-grow-1 u-price">
                               <view v-bind:class="[textStyle === 2 ? 'main-center' : '', 'dir-left-nowrap', 'cross-center']">
                                   <view v-if="showGoodsPrice" class="u-goods-price">
                                       <u-new-price v-if="goods.price_content" :list-style="listStyle" :price-content="goods.price_content"></u-new-price>
                                   </view>
                                   <view v-if="isShowMemPrice(goods)" class="u-member-margin">
                                       <app-member-price
                                           :theme="theme"
                                           v-bind:price="goods.level_price"
                                       ></app-member-price>
                                   </view>
                                  <view v-if="isShowVip(goods)" class="u-member-margin">
                                      <app-sup-vip
                                          v-bind:is_vip_card_user="goods.vip_card_appoint.is_vip_card_user"
                                          v-bind:discount="goods.vip_card_appoint.discount"
                                      ></app-sup-vip>
                                  </view>
                               </view>
                               <view  v-bind:class="[textAlign, 'u-original-price']" v-if="isShowOriginalPrice(goods)" style="font-size: 24rpx">
                                   ￥{{goods.original_price}}
                               </view>
                           </view>
                           <template v-if="isShowBuyBtn(goods) === 1 && textStyle !== 2">
                               <view
                                   v-if="buyBtn === 'text'"
                                   v-on:click.stop="buyProduct(goods)"
                                   v-bind:class="[buyBtnClass, 'u-text-btn', 'box-grow-0']"
                                   v-bind:style="goods.buy_goods_auth ? btnStyle : disabledBtn"
                               >{{buyBtnText}}</view>
                               <view
                                   v-else
                                   v-on:click.stop="buyProduct(goods)"
                                   :style="{'background-color': goods.buy_goods_auth ? theme.background: '#999999'}"
                                   v-bind:class="['u-cart-btn-icon', 'box-grow-0', 'u-cart-btn-icon-' + buyBtn]"
                               ></view>
                           </template>
                       </view>
                   </view>
               </block>
           </template>
            <!--一行两个-->
            <template v-else-if="listStyle === 2">
               <block v-for="(goods, index) in goodsList" v-bind:key="index">
                   <view
                       hover-class="goods-hover-class"
                       v-on:click.stop="router(goods)"
                       :style="[styleBox,calcStyle]"
                       v-bind:class="[goodsStyleObject, 'u-one-line-two', 'dir-top-nowrap']"
                   >
                       <view class="u-top box-grow-0" style="width: 100%">
                           <!-- 售罄 -->
                           <view
                               v-if="isShowStock(goods)"
                               :class="goodsStyle !== 2 ? 'u-out-dialog' : 'u-border-out-dialog'"
                               :style="{borderRadius: calcPicRadius, borderTopLeftRadius: showGoodsTag == 1 ? 0 : `#{cBorderTop}rpx`}"
                           >
                               <image
                                   :class="goodsStyle !== 2 ? 'u-dialog-img' : 'u-border-dialog-img'"
                                   v-bind:src="sellOutPic"
                               ></image>
                           </view>
                           <!-- 角标 -->
                           <image
                               v-if="showGoodsTag == 1"
                               v-bind:class="[tagLeftTop, 'u-goods-tag']"
                               v-bind:src="goodsTagPicUrl"
                           ></image>
                           <!-- 商品封面图 -->
                           <app-image
                               :borderRadius="calcPicRadius"
                               width="100%"
                               height="346rpx"
                               v-bind:img-src="goods.cover_pic"
                               v-bind:mode="mode"
                           ></app-image>
                       </view>
                       <view v-bind:class="['u-bottom', 'box-grow-1', 'dir-top-nowrap', showGoodsName ? 'main-between' : 'main-right']">
                            <view v-if="(isDIY && showGoodsName) || isShowGoodsName" v-bind:class="[textAlign, 'u-goods-name', 't-omit-two']">
                                <text v-if="signShow && goods.tag" class="goods-tag">{{goods.tag}}</text>{{goods.name}}
                            </view>
                           <view class="box-grow-0 u-price dir-left-nowrap cross-bottom main-between" >
                               <view class="box-grow-1">
                                  <view v-if="goods.sign == 'weekly_buy' && isIndex" class="u-margin dir-left-nowrap cross-bottom">
                                      <text class="weekly-buy-info">
                                          {{goods.type_name}}
                                      </text>
                                  </view>
                                  <view v-if="goods.sign == 'pick' && activity" class="u-margin dir-left-nowrap cross-bottom">
                                      <text :style="{'background-color': theme.background}" class="u-des-price">
                                          {{activity.rule_price}}元任选{{activity.rule_num}}件
                                      </text>
                                  </view>
                                  <view v-if="goods.sign === 'advance' && goods.deposit && goods.swell_deposit" class="u-margin dir-left-nowrap cross-bottom">
                                      <text :style="{'background-color': theme.background}" class="u-des-price">
                                          定金￥{{goods.deposit}}抵￥{{goods.swell_deposit}}
                                      </text>
                                  </view>
                                  <view v-if="goods.sign === 'flash_sale'" class="u-margin dir-left-nowrap cross-bottom">
                                      <text v-if="goods.discount_type === 1" :style="{'background-color': theme.background}" class="u-des-price">{{goods.min_discount}}折
                                      </text>
                                      <text v-if="goods.discount_type === 2" :style="{'background-color': theme.background}" class="u-des-price">减{{goods.min_discount}}元
                                      </text>
                                  </view>
                                   <view
                                       v-if="isShowMemPrice(goods) && !isIndex"
                                       v-bind:class="[pluginAlign, 'u-price-margin']"
                                     >
                                       <app-member-price :theme="theme" v-bind:price="goods.level_price"></app-member-price>
                                   </view>
                                   <view
                                       v-if="isShowVip(goods)"
                                       v-bind:class="[pluginAlign, 'u-price-margin']"
                                   >
                                       <app-sup-vip
                                           v-bind:is_vip_card_user="goods.vip_card_appoint.is_vip_card_user"
                                           v-bind:discount="goods.vip_card_appoint.discount"
                                       ></app-sup-vip>
                                   </view>
                                   <view v-if="showGoodsPrice || isShowOriginalPrice(goods)"
                                          v-bind:class="[!isDIY && goods.is_sales === 1 ? 'dir-left-nowrap main-left cross-center' : 'dir-top-nowrap', 'u-price-margin' , goods.is_sales === 1 ? pluginAlign : null]">
                                       <view v-if="showGoodsPrice" :style="{'color': theme.color}" v-bind:class="['u-goods-price', textAlign]">
                                           <u-new-price v-if="goods.price_content" :list-style="listStyle" :price-content="goods.price_content"></u-new-price>
                                       </view>
                                       <text v-if="isShowOriginalPrice(goods)" style="font-size: 24rpx" v-bind:class="[goods.is_sales === 1 ? 'u-original-margin' : '', 't-omit', 'u-original-price',  textAlign]">
                                           ￥{{goods.original_price}}
                                       </text>
                                   </view>
                                    <template v-if="!isDIY">
                                        <view v-if="isNaN(goods.sales) && goods.is_sales === 1 && goods.is_negotiable !== 1 && !isIndex" v-bind:class="[textAlign, 'u-goods-sales', !showGoodsPrice ? 'u-price-margin' : '']">{{goods.sales}}</view>
                                        <view v-if="!isNaN(goods.sales) && goods.is_sales === 1 && goods.is_negotiable !== 1 && !isIndex" v-bind:class="[textAlign, 'u-goods-sales', !showGoodsPrice ? 'u-price-margin' : '']">销量{{goods.sales}}{{goods.unit}}</view>
                                    </template>
                                   <view v-if="goods.sign === 'exchange'" v-bind:class="[textAlign, 'u-goods-sales', !showGoodsPrice ? 'u-price-margin' : '']">库存:{{goods.goods_stock}}{{goods.unit}}</view>
                                   <view
                                       v-if="isShowMemPrice(goods) && isIndex" :style="{'color':theme.color,'background-color': theme.background_o}" class="index-member-price" style="margin-top: -10rpx;">会员价{{goods.level_price == 0 ? ' 免费': '￥' + goods.level_price}}
                                   </view>
                               </view>
                               <template v-if="isShowCart && goods.goods_stock !== 0 && goods.is_negotiable !== 1 || (isDIY && isShowBuyBtn(goods) === 1 && textStyle !== 2)">
                                   <view
                                       v-if="buyBtn === 'text'"
                                       v-bind:class="[buyBtnClass, 'u-text-btn', 'box-grow-0']"
                                       v-bind:style="goods.buy_goods_auth ? btnStyle : disabledBtn"
                                       v-on:click.stop="buyProduct(goods)"
                                   >{{buyBtnText}}</view>
                                   <view
                                       v-else
                                       :style="{'background-color': goods.buy_goods_auth ? theme.background: '#999999'}"
                                       v-bind:class="['u-cart-btn-icon', 'box-grow-0', 'u-cart-btn-icon-' + buyBtn]"
                                       v-on:click.stop="buyProduct(goods)"
                                   ></view>
                               </template>
                           </view>
                       </view>
                   </view>
               </block>
           </template>
            <!--一行三个-->
            <template v-else-if="listStyle === 3">
                <view class="dir-top-nowrap" style="width: 100%">
                    <view v-for="(goodsList, indexx) in group" v-bind:key="indexx"
                          class="dir-left-nowrap main-between box-grow-0" style="width: 100%;margin-bottom: 16rpx">
                       <view style="height: inherit;width: 100%" v-for="(goods, index) in goodsList" v-bind:key="index">
                           <view
                               v-if="!goods._v"
                               hover-class="goods-hover-class"
                               v-on:click.stop="router(goods)"
                               :style="[styleBox,calcStyle]"

                           style="margin-left: 16rpx;margin-right:0;height: 100%"
                               v-bind:class="[goodsStyleObject, 'u-one-line-three', 'dir-top-nowrap', 'box-grow-0']"
                           >
                               <view class="u-top box-grow-0" style="width: 100%">
                                   <!-- 售罄 -->
                                   <view
                                       v-if="isShowStock(goods)"
                                       class="u-out-dialog"
                                       :style="{borderRadius: calcPicRadius, borderTopLeftRadius: showGoodsTag == 1 ? 0 : `#{cBorderTop}rpx`}"
                                   >
                                       <image
                                           class="u-dialog-img"
                                           v-bind:src="sellOutPic"
                                       ></image>
                                   </view>
                                   <!-- 角标 -->
                                   <image
                                       v-if="showGoodsTag == 1"
                                       v-bind:class="[tagLeftTop, 'u-goods-tag']"
                                       v-bind:src="goodsTagPicUrl"
                                   ></image>
                                   <!-- 商品封面图 -->
                                   <app-image
                                       :borderRadius="calcPicRadius"
                                       width="100%"
                                       height="224rpx"
                                       v-bind:img-src="goods.cover_pic"
                                       v-bind:mode="mode"
                                   ></app-image>
                               </view>
                               <view class="u-bottom box-grow-1 dir-top-nowrap main-between">
                                   <view v-if="(isDIY && showGoodsName) || isShowGoodsName" v-bind:class="[textAlign, 'box-grow-0', 'u-goods-name', 't-omit-two']">
                                       {{goods.name}}
                                   </view>
                                   <view class="box-grow-1 dir-top-nowrap main-right">
                                       <view
                                           v-if="isShowMemPrice(goods)"
                                           v-bind:class="[pluginAlign, 'u-price-margin']"
                                       >
                                           <app-member-price :theme="theme" v-bind:price="goods.level_price"></app-member-price>
                                       </view>
                                       <view
                                           v-if="isShowVip(goods)"
                                           v-bind:class="[pluginAlign, 'u-price-margin']"
                                       >
                                           <app-sup-vip
                                               v-bind:is_vip_card_user="goods.vip_card_appoint.is_vip_card_user"
                                               v-bind:discount="goods.vip_card_appoint.discount"
                                           ></app-sup-vip>
                                       </view>
                                       <view class="box-grow-0 u-price-margin dir-left-nowrap cross-center" v-bind:class="[!showGoodsPrice && textStyle !== 2 ? 'main-right' : 'main-between', textStyle === 2 ? 'main-center' : '']">
                                           <view v-if="showGoodsPrice || isShowOriginalPrice(goods)" :style="{'color': theme.color}" class="u-goods-price">
                                               <view v-if="showGoodsPrice" v-bind:class="textAlign">
                                                   <u-new-price v-if="goods.price_content" :list-style="listStyle" :price-content="goods.price_content"></u-new-price>
                                               </view>
                                               <view v-if="isShowOriginalPrice(goods)" v-bind:class="[textAlign, 'u-original-price']" style="font-size:20rpx">￥{{goods.original_price}}</view>
                                               <view v-if="!isDIY && goods.is_sales === 1 && goods.is_negotiable !== 1" v-bind:class="['u-goods-sales']">{{goods.sales}}</view>
                                           </view>
                                           <view
                                                v-if="isShowCart && goods.goods_stock !== 0 && goods.is_negotiable !== 1 || (isDIY && isShowBuyBtn(goods) && textStyle !== 2)"
                                                v-on:click.stop="buyProduct(goods)"
                                                :style="{'background-color': goods.buy_goods_auth ? theme.background: '#999999'}"
                                                v-bind:class="['u-cart-btn-icon', 'box-grow-0', 'u-cart-btn-icon-' + buyBtn]"
                                           >
                                           </view>
                                           <view v-if="isDIY && isShowBuyBtn(goods) === 0 && textStyle !== 2 && showBuyBtn" class="u-cart-btn-icon"></view>
                                       </view>
                                   </view>
                               </view>
                           </view>
                       </view>
                    </view>
                </view>
           </template>
        </view>
        <!--购物车-->
        <template v-if="isShowAttr">
            <u-attr
                v-if="attrGoods.attrShow || attrGoods.goods"
                v-model="attrGoods.attrShow"
                :checked="attrGoods.select"
                :goods="attrGoods.goods"
                :theme="themeColor"
                @check="checkClick"
            ></u-attr>
        </template>
    </view>
</template>

<script>
    import { mapGetters, mapState } from "vuex";
    import gConfig from "@/store/modules/globalConfiguration";
    import uNewPrice from './u-new-price'
    import uAttr from "../goods/u-attr";

    export default {
        name: "u-goods-list",
        props: {
            bg: {
                type: String,
                default: '#FFFFFF',
            },
            cBorderBottom: [String, Number],
            cBorderTop: [String, Number],
            cPaddingLr: {
                type: [String,Number],
                default: 24
            },
            // 显示插件
            showAll: {
                type: Boolean,
                default: false
            },
            // 显示插件
            signShow: {
                type: Boolean,
                default: false
            },
            // 活动信息
            activity: {
                type: Object
            },
            // 是否为DIY
            isDIY: {
                type: Boolean,
                default: false
            },
            // 是否显示分类
            showCat: {
                type: Boolean
            },
            // 分裂列表
            catList: {
                type: Array
            },
            // 分类样式
            catStyle: {
                type: Number
            },
            // 主题色
            theme: {
                type: Object
            },
            // 商品列表
            list: {
                type: Array
            },
            // 列表样式 -1 列表模式 0 左右滑动 1 一行一个 2 一行两个 3 一行三个
            listStyle: {
                type: [Number , Boolean]
            },
            // 列表模式显示分割线 1 显示 0 不显示
            borderShow: {
                type: Number
            },
            // 商品样式 1 白底无边框 2 白底有边框 3 无底无边框
            goodsStyle: {
                type: Number
            },
            // 商品封面图是否填充 0 留白 1 填充
            fill: {
                type: Number,
                default: 1
            },
            // 商品右上角角标 url
            goodsTagPicUrl: {
                type: String
            },
            // 是否展示角标 0 不展示 1 展示
            showGoodsTag: {
                type: [Number, Boolean]
            },
            // 是否展示商品名称 0 不展示 1 展示
            showGoodsName: {
                type: [Number, Boolean],
                default: 1
            },
            // 是否展示商品价格 0 不展示 1 展示
            showGoodsPrice: {
                type: [Number, Boolean],
                default: 1
            },
            // 显示购买按钮 0 不展示 1 展示
            showBuyBtn: {
                type: [Number, Boolean],
                default: 1
            },
            // 购买按钮样式 cart 购物车 add 加号 text 文字
            buyBtn: {
                type: String,
                default: 'cart'
            },
            // 按钮样式
            buyBtnStyle: {
                type: [String, Number]
            },
            // 按钮文案
            buyBtnText: {
                type: String
            },
            // text按钮颜色
            buttonColor: {
                type: String
            },
            // 文本对齐方式 1 左对齐 2 居中
            textStyle: {
                type: Number
            },
            // 商品封面图宽高比例 1-1 3-2
            goodsCoverProportion: {
                type: String
            },
            // 原价显示
            isUnderLinePrice: {
                type: Boolean,
                default: true
            },
            // 是否显示规格
            isShowAttr: {
                type: Boolean,
                default: false
            },
            isBuy: {
                type: Boolean,
                default: true
            },
            // 预览接口
            previewUrl: {
                type: String
            },
            // 支付接口
            submitUrl: {
                type: String
            },
            // 载入间隔
            addTime: {
                type: Number,
                default: 0
            },
            // 分页加载
            pagination: {
                type: Boolean,
                default: false
            },
            reset: {
                type: Boolean,
                default: false
            },
            //标签颜色
            tagColor: {
                type: String
            },
            //选中颜色
            catSelectedColor: {
                type: String
            },
            //未选中颜色
            catUnselectedColor: {
                type: String
            },
            //背景色
            catBgColor: {
                type: String
            },
            //是否默认边框
            isDefaultPadding: {
                type: Boolean,
                default: true
            },
            //是否默认边框
            isIndex: {
                type: Boolean,
                default: false
            },
        },
        computed: {
            themeColor() {
                return this.theme ? this.theme : this.getTheme
            },
            ...mapState({
                cGoodsStyle(){
                    let style = {};
                    switch (this.listStyle) {
                        case -1:
                            Object.assign(style,{
                                padding: 0,
                                marginBottom: (this.goodsList && this.goodsList.length && !this.showAll) ? '-32rpx' : '',
                            });
                            break;
                        case 0:
                            Object.assign(style,{
                                padding: 0,
                                // #ifdef MP-BAIDU
                                width: `100%`,
                                marginBottom: this.showGoodsName ?  0 : '-25%',
                                // #endif
                            });
                            break;
                        case 1:
                            Object.assign(style,{
                                padding: 0,
                                marginBottom: (this.goodsList && this.goodsList.length && !this.showAll) ? '-24rpx' : '',
                            });
                            break;
                        case 2:
                            Object.assign(style,{
                                padding: 0,
                                marginBottom: (this.goodsList && this.goodsList.length && !this.showAll) ? '-24rpx' : '',
                            });
                            break;
                        case 3:
                            Object.assign(style,{
                                padding: 0,
                                marginBottom: (this.goodsList && this.goodsList.length && !this.showAll) ? '-16rpx' : '',
                                marginLeft: (this.goodsList && this.goodsList.length && !this.showAll) ? '-16rpx' : '',
                            });
                            break;
                        default:
                            return {};
                    }
                    if(this.isDefaultPadding){
                        Object.assign(style,{padding: '0 24rpx'})
                    }
                    return style;
                },
                group(){
                    let array = this.goodsList;
                    let subGroupLength = 3;
                    array = JSON.parse(JSON.stringify(array));
                    let length = array.length;
                    let addNum = length % subGroupLength === 0 ? 0 : subGroupLength - length % subGroupLength;
                    array = array.concat(new Array(addNum).fill({'_v': true}))

                    let index = 0;
                    let newArray = [];
                    while (index < array.length) {
                        newArray.push(array.slice(index, index += subGroupLength));
                    }
                    return newArray;
                },
                calcPicRadius() {
                    let {cBorderTop, listStyle, isDefaultPadding} = this;
                    if (listStyle === -1 || (!listStyle && listStyle !== 0)) {
                        return isDefaultPadding ? '16rpx': `${cBorderTop}rpx`;
                    } else {
                        return isDefaultPadding ?  '16rpx 16rpx 0 0': `${cBorderTop}rpx ${cBorderTop}rpx 0 0`;
                    }
                },
                calcStyle() {
                    let limit = 16;
                    let {cPaddingLr, goodsStyle, listStyle} = this;
                    limit = (listStyle - 1) * limit;
                    let padding = cPaddingLr !== undefined ? Number(cPaddingLr) * 2 : 0;
                    let border = goodsStyle === 2 ? listStyle * 2 : 0;
                    let width = 750 - padding - limit - border;
                    return {
                        width: width / listStyle  + 'rpx'
                    }
                },
                styleBox(){
                    let {
                        bg,
                        cBorderTop,
                        cBorderBottom
                    } = this;
                    return {
                        borderTopLeftRadius: `${cBorderTop}rpx`,
                        borderTopRightRadius: `${cBorderTop}rpx`,
                        borderBottomLeftRadius: `${cBorderBottom}rpx`,
                        borderBottomRightRadius: `${cBorderBottom}rpx`,
                        background: this.goodsStyle === 3 ? '': '#FFFFFF',//主题色冲突回滚
                        //background:'#FFFFFF',
                        overflow: 'hidden'
                    }
                },

                // 全局设置
                appSetting: function(state) {
                    return state.mallConfig.mall.setting
                },
                // 小程序图片
                appImg: function(state) {
                    return state.mallConfig.__wxapp_img.mall;
                },
                // 全局显示购物车
                isShowCart: function(state) {
                    return !this.isDIY && state.mallConfig.mall.setting.is_show_cart && this.showBuyBtn;
                },
                // 全局显示商品名称
                isShowGoodsName: function(state) {
                    return !this.isDIY && state.mallConfig.mall.setting.is_show_goods_name;
                },
                platform: function(state) {
                    return state.gConfig.systemInfo.platform;
                }
            }),
            ...mapGetters('mallConfig',{
                getVideo: 'getVideo',
                getTheme: 'getTheme',
            }),
            // 获取商品数组
            copyList() {
                if (!this.is_show_off) return [];
                if (this.showCat) {
                    return this.catList[this.activeCurrent].goodsList;
                } else {
                    return this.list;
                }
            },
            // 商品样式
            goodsStyleObject: function() {
                let str = '';
                this.goodsStyle === 2 ? str += 'u-is-border ' : '';
                this.goodsStyle !== 3 ? str += 'u-white-back': '';
                return str;
            },
            // 商品封面图是否填充
            mode: function() {
                let str = '';
                this.fill === 1 ? str = 'aspectFill' : str = 'aspectFit';
                return str;
            },
            // 售罄图片
            sellOutPic: function() {
                return this.appSetting.is_use_stock == '1' ?  this.appImg.plugins_out : this.appSetting.sell_out_pic;
            },
            // 角标弧度
            tagLeftTop: function() {
              return '';
                return this.listStyle === -1 || this.listStyle === 0 || this.listStyle === 2 || this.listStyle === 3 ? 'u-goods-tag-radius' : '';
            },
            // 文字按钮样式
            buyBtnClass: function() {
                let buyBtnClass = ``;
                if (this.buyBtnStyle == 2 || this.buyBtnStyle == 4) {
                    buyBtnClass += `u-text-btn-border `;
                }
                if (this.buyBtnStyle == 4 || this.buyBtnStyle == 3) {
                    buyBtnClass += `u-text-btn-radius`;
                }
                return buyBtnClass;
            },
            // 按钮样式
            btnStyle: function() {
                let btnStyle = ``;
                if (this.buyBtnStyle == 1 || this.buyBtnStyle == 3) {
                    btnStyle += `background-color: ${this.buttonColor ? this.buttonColor : this.theme.background};color: #ffffff;`;
                } else {
                    btnStyle += `border-color: ${this.buttonColor ? this.buttonColor : this.theme.background};color: ${this.buttonColor ? this.buttonColor : this.theme.color};`;
                }
                return btnStyle;
            },
			disabledBtn: function() {
                let btnStyle = ``;
                if (this.buyBtnStyle == 1 || this.buyBtnStyle == 3) {
                    btnStyle += `background-color: ${this.disabledColor};color: #ffffff;`;
                } else {
                    btnStyle += `border-color: ${this.disabledColor};color: ${this.disabledColor};`;
                }
                return btnStyle;
			},
            // 文本对齐方式
            textAlign: function() {
                return this.textStyle === 2 ? 'u-text-align' : null;
            },
            // 插件对齐方式
            pluginAlign: function() {
                return this.textStyle === 2 ? 'dir-left-nowrap main-center' : null;
            },
            // 一行一个图片高度
            coverPicHeight: function() {
                return this.goodsCoverProportion === '1-1' ? '702rpx' : '468rpx';
            },
            // 商品列表样式
            goodsListClass: function() {
                if (this.listStyle === 2) {
                    return 'dir-left-wrap main-between u-goods-list';
                } else if (this.listStyle === 3) {
                    return 'dir-left-wrap main-left u-one-line-three-list';
                } else if (this.listStyle === 0) {
                    return 'u-swipe-left-right-list';
                } else if (this.borderShow === 1) {
                    return 'u-goods-list u-bottom-border';
                } else {
                    return 'u-goods-list';
                }
            }
        },
        data() {
            return {
                catList_NEW: [],
                scrollLeft: 0,
                // 当前选中分类
                activeCurrent: 0,
                // 是否展示
                is_show_off: true,
                // 规格商品
                attrGoods: {
                    goods: null,
                    attrShow: 0,
                    select: null,
                },
                // 临时列表
                tempList: [],
                // 商品数组
                goodsList: [],
				disabledColor: '#999999',
				disable: 'disable',
            }
        },
        methods: {
            specification(goods) {
                this.attrGoods.select = null;
                uni.showLoading({
                    text: '',
                    mask: true
                });
                this.$request({
                    url: this.$api.goods.attr,
                    data: {
                        id: goods.id,
                        mch_id: goods.mch_id
                    }
                }).then(e => {
                    uni.hideLoading();
                    if (e.code === 0) {
                        this.attrGoods.goods = Object.assign(goods, e.data);
                        this.$emit('show',true)
                        this.attrGoods.attrShow = true;
                    } else {
                        uni.showToast({
                            title: e.msg,
                            icon: 'none'
                        })
                    }
                })
            },
            checkClick({item}) {
                this.attrGoods.select = item;
            },

            // 复制而不是引用对象和数组
            cloneData(data) {
                return JSON.parse(JSON.stringify(data));
            },
            // 循环载入
            splitData() {
                if (!this.tempList.length) return;
                let item = this.tempList[0];
                this.goodsList.push(item);
                this.tempList.splice(0, 1);
                if (this.tempList.length) {
                    setTimeout(() => {
                        this.splitData();
                    }, this.addTime);
                }
            },
            // 切换分类
            changeNav(index) {
                this.goodsList = [];
                this.activeCurrent = index;
                this.tempList = this.cloneData(this.copyList);
                /////////
                let left = 0;
                for (let i = 0; i < this.catList_NEW.length; i++) {
                    if (i === index) {
                        left = left + this.catList_NEW[i].width / 2;
                        break;
                    } else {
                        left += this.catList_NEW[i].width + uni.upx2px(44);
                    }
                }
                this.scrollLeft = left - uni.upx2px(750 / 2 - 40) || 0;
                ////////
                this.splitData();
            },
            // 是否展示售罄
            isShowStock(goods) {
                return this.appSetting.is_show_stock === 1 && goods.goods_stock === 0 ? 1: 0;
            },
            // 是否展示购物按钮
            isShowBuyBtn(goods) {
                return this.showBuyBtn && goods.goods_stock !== 0 && goods.is_negotiable !== 1 ? 1 : 0;
            },
            // 是否展示会员价
            isShowMemPrice(goods) {
                return (goods.level_show === 1 || goods.level_show === 2) && goods.is_negotiable !== 1 ? 1 : 0;
            },
            // 是否展示超级会员价
            isShowVip(goods) {
                return goods.vip_card_appoint && goods.vip_card_appoint.discount && goods.is_negotiable !== 1 ? 1 : 0;
            },
            // 是否显示原价
            isShowOriginalPrice(goods) {
                return this.isUnderLinePrice && goods.is_negotiable !== 1 ? 1 : 0;
            },
            // 购买按钮点击事件
            buyProduct(goods) {
                if(this.isBuy) {
                    if (this.isShowAttr) {
                        this.specification(goods)
                    } else {
                        uni.showLoading({
                            text: '',
                            mask: true
                        });
                        this.$request({
                            url: this.$api.goods.attr,
                            data: {
                                id: goods.id,
                                mch_id: goods.mch_id
                            }
                        }).then(e => {
                            uni.hideLoading();
                            if (e.code === 0) {
                                let data = Object.assign(goods, e.data);
                                this.$emit('buyProduct', {
                                    goods: data,
                                    attrShow: Math.random()
                                });
                            } else {
                                uni.showToast({
                                    title: e.msg,
                                    icon: 'none'
                                })
                            }
                        })
                    }
                }else {
                    this.router(goods);
                }
            },
            // 路由跳转
            router(goods) {
                // #ifdef MP-BAIDU
                uni.navigateTo({
                    url: goods.page_url
                });
                // #endif
                // #ifndef MP-BAIDU
                if (goods.video_url && this.getVideo == 1 && !(goods.sign === 'lottery' || goods.sign === 'bargain' || goods.sign === 'wholesale')) {
                    let id = goods.id;
                    if (goods.sign === 'advance') {
                        id = goods.id ? goods.id : goods.goods_id;
                    } else if (goods.sign === 'gift') {
                        id = id + '&is_share=1';
                    }
                    // #ifdef MP
                    uni.navigateTo({
                        url: `/pages/goods/video?goods_id=${id}&sign=${goods.sign}`
                    });
                    // #endif
                    // #ifdef H5
                    uni.navigateTo({
                        url: goods.page_url
                    });
                    // #endif
                } else {
                    uni.navigateTo({
                        url: goods.page_url
                    });
                }
                // #endif
            },
            empty() {
                this.goodsList = [];
            }
        },  
        watch: {
            catList: {
                handler(newValue) {
                    if (!this.showCat) return;
                    const self = this;
                    this.$nextTick(() => {
                        self.catList_NEW = JSON.parse(JSON.stringify(newValue));
                        self.catList_NEW.forEach(item => {
                            let query = null;
                            // #ifndef MP-ALIPAY
                            query = uni.createSelectorQuery().in(this);
                            // #endif
                            // #ifdef MP-ALIPAY
                            query = uni.createSelectorQuery();
                            // #endif
                            self.catList_NEW.map((item1,index) => {
                                query.select(`#scroll-${index}`).boundingClientRect(item => {
                                    if(item) item1['width'] = item.width;
                                }).exec();
                            })
                        })
                        console.log(self.catList_NEW,123);
                    })

                    !this.$validation.array(newValue) || this.$validation.isEmpty(newValue) ? this.is_show_off = false : this.is_show_off = true;
                },
                deep: true,
                immediate: true
            },
            copyList: {
               handler(nVal, oVal) {
                   if (nVal) {
                       if (this.pagination && !this.reset) {
                           let startIndex = Array.isArray(oVal) && oVal.length > 0 ? oVal.length : 0;
                           this.tempList = this.tempList.concat(this.cloneData(nVal.slice(startIndex)));
                       } else {
                           this.goodsList = [];
                           this.tempList = this.cloneData(nVal);
                       }
                       this.splitData();
                   }
                   this.tempList && this.splitData();
               },
                deep: true,
                immediate: true
            }
        },
        components: {
            uNewPrice,
            uAttr,
        }
    }
</script>

<style scoped lang="scss">
    .weekly-buy-info {
        font-size: #{24rpx};
        color: #999;
    }
    .index-member-price {
        font-size: #{20rpx};
        height: #{28rpx};
        line-height: #{28rpx};
        padding: 0 #{10rpx};
        background-color: rgba(255, 69, 68, 0.1);
        margin-top: #{-3rpx};
        border-radius: #{4rpx};
        display: inline-block;
    }
    .u-des-price {
        display: inline-block;
        font-size: 19upx;
        color: #ffffff;
        border-radius: 7upx;
        padding: 0upx 5upx;
    }
    .u-list {
        width: 100%;
        overflow: hidden;

        ::-webkit-scrollbar {
            display: none;
            width: 0 !important;
            height: 0 !important;
            -webkit-appearance: none;
            background: transparent;
        }
    }
    .u-scroll-view {
        white-space: nowrap;
        //width: 750upx;
        height: 80upx;
        .u-current-round {
            height: 56upx;
            width: auto;
            padding-top:0;
            padding-left: 24upx;
            padding-right: 24upx;
            border-radius: 30upx;
            line-height: 56upx;
            margin: 21.5upx 24upx;
        }
    }
    .u-nav-item {
        display: inline-block;
        padding-top:22upx;
        padding-bottom: 7upx;
        font-size: 32upx;
        margin-right: 52upx;
        white-space: nowrap;
        border-bottom: 4upx solid transparent;
    }
    .u-active-current-round {
        color: white;
    }
    .u-default-text {
        color: #666666;
    }
    .u-goods-list {
        padding: 24upx 24upx 0 24upx;
        &.u-bottom-border {
            padding: 0;
            padding-top: 24upx;
            >.u-list-mode {
                padding: 16upx 24upx;
                margin-bottom: 0;
                border-radius: 0;
                border-bottom: 1upx solid #e2e2e2;
                &:last-of-type {
                    border-bottom: 0;
                }
            }
        }
    }
    .u-swipe-left-right-list {
        // #ifdef MP-BAIDU
        width: 750upx;
        height: 424upx;
        // #endif
        padding: 24upx 0 0 24upx;
    }
    .u-is-border {
        border: 1upx solid #e2e2e2;
    }
    .u-white-back {
        background-color: #ffffff;
    }
    %background-image {
        background-repeat: no-repeat;
        background-size: cover;
        background-position: center;
    }
    .u-text-btn {
        height: 48upx;
        line-height: 48upx;
        padding: 0 20upx;
        font-size: 28upx;
    }
    .u-text-btn-radius {
        border-radius: 24upx;
    }
    .u-text-btn-border {
        border: 1upx solid;
    }
    .u-out-dialog {
        position: absolute;
        height: 100%;
        z-index: 11;
        top: 0;
        left: 0;
        background-color: rgba(0,0,0,.5);
    }
    .u-border-out-dialog {
        position: absolute;
        height: 100%;
        z-index: 11;
        top: 0;
        left: 0;
        background-color: rgba(0,0,0,.5);
    }
    .u-text-align {
        text-align: center;
    }
    .u-goods-tag {
        position: absolute;
        left: 0;
        top: 0;
        z-index: 10;
        width: 64upx;
        height: 64upx;
    }
    .u-goods-tag-radius {
        border-top-left-radius: 16upx;
    }
    .u-original-price {
        color: #999999;
        font-size: 22upx;
        text-decoration: line-through;
    }
    .u-goods-sales {
        color: #b5b5b5;
        font-size: 24upx;
    }
    .u-cart-btn-icon {
        width: 50upx;
        height: 50upx;
        border-radius: 50%;
        @extend %background-image;
    }
    .u-cart-btn-icon-cart {
        background-image: url('../../../static/image/icon/cats.png');
    }
    .u-cart-btn-icon-add {
        background-image: url('../../../static/image/icon/add-to.png');
    }
    .u-goods-name {
        color: #353535;
    }
    .u-original-margin {
        margin-left: 10upx;
    }
    .u-price-margin {
        margin-top: 5upx;
    }
    .u-list-mode {
        margin-bottom: 32upx;
        border-radius: 16upx;
        .u-right {
            height: 220upx;
            padding: 28upx 24upx 15upx 20upx;
        }
        .u-left {
            position: relative;
        }
        .u-out-dialog {
            width: 220upx;
            border-radius: 16upx;
        }
        .u-dialog-img {
            border-radius: 16upx;
            width: 220upx;
            height: 220upx;
        }
        .u-goods-name {
            font-size: 28upx;
            line-height: 38upx;
        }
        .u-goods-price {
            font-size: 30upx;
        }
    }
    .u-swipe-left-right {
        // #ifdef MP-BAIDU
        height: 424upx;
        // #endif
        padding-bottom: 24upx;
        white-space: nowrap;
        .u-goods {
            display: inline-block;
            border-radius: 16upx;
            padding-bottom: 16upx;
            margin-right: 16upx;
        }
        .u-top {
            position: relative;
            margin-bottom: 8upx;
        }
        .u-out-dialog {
            width: 200upx;
            border-radius: 16upx 16upx 0 0;
            overflow: hidden;
        }
        .u-dialog-img {
            width: 200upx;
            height: 200upx;
        }
        .u-bottom {
            padding: 0 10upx;
        }
        .u-goods-name {
            font-size: 23upx;
            line-height: 33upx;
            margin-bottom: 8upx;
            padding: 0 10upx 0 10upx;
        }
        .u-goods-price {
            font-size: 23upx;
        }
        .u-member-margin {
            margin-bottom: 8upx;
        }
        .u-content-height {
            width: 200upx;
            height: calc(100% - 208upx);
        }
    }
    .u-one-per-line {
        margin-bottom: 24upx;
        border-radius: 16upx;
       /* //overflow: hidden;*/
        .u-top {
            position: relative;
            width: 100%;
        }
        .u-out-dialog {
            width: 100%;
        }
        .u-dialog-img {
            width: 100%;
            height: 100%;
        }
        .u-bottom {
            padding: 0 24upx 21upx 24upx;
            margin-top: 16upx;
        }
        .u-goods-name {
            padding: 30upx 24upx 0 24upx;
            font-size: 28upx;
            line-height: 38upx;
        }
        .u-goods-price {
            font-size: 28upx;
        }
        .u-member-margin {
            margin-left: 10upx;
        }
    }
    .u-one-line-two {
        width: 346upx;
        margin-bottom: 25upx;
        border-radius: 16upx;
        .u-top {
            width: 346upx;
            height: 346upx;
            position: relative;
        }
        .u-out-dialog, .u-dialog-img {
            width: 100%;
            height: 346upx;
            border-radius: 16upx 16upx 0 0;
        }
        .u-border-out-dialog, .u-border-dialog-img {
            width: 344upx;
            height: 346upx;
            border-radius: 16upx 16upx 0 0;
        }
        .u-bottom {
            padding-bottom: 15upx;
        }
        .u-goods-name {
            margin-top: 20upx;
            font-size: 28upx;
            padding: 0 24upx;
            line-height: 38upx;
            height: 76upx;
            // #ifdef MP-ALIPAY
            height: 74upx;
            // #endif
        }
        .u-price {
            padding: 0 24upx;
        }
        .u-goods-price {
            font-size: 28upx;
        }
    }
    .u-one-line-three-list {
        padding: 24upx 9upx 0 24upx;
    }
    .u-one-line-three {
        width: 224upx;
        margin:0 15upx 0 0;
        border-radius: 16upx;
        /*overflow: hidden;*/
        .u-top {
            position: relative;
        }
        .u-top, .u-out-dialog, .u-dialog-img {
            width: 100%;
            height: 224upx;
            border-right: 16upx 16upx 0 0;
        }
        .u-goods-name {
            font-size: 26upx;
            margin-top: 10upx;
            line-height: 36upx;
            height: 72upx;
            // #ifdef MP-ALIPAY
            height: 70upx;
            // #endif
        }
        .u-bottom {
            padding: 0 10upx 15upx 10upx;
        }
        .u-goods-price {
            font-size: 25upx;
        }
        .u-cart-btn-icon {
            width: 45upx;
            height: 45upx;
        }
        .u-goods-sales {
            font-size: 22upx;
        }
    }
    .goods-tag {
        font-size: 22rpx;
        padding: 0 6rpx;
        color: #FF4544;
        height: 28rpx;
        line-height: 28rpx;
        border-radius: 14rpx;
        background-color: #FEEEEE;
        margin-right: 10rpx;
        margin-top: -5rpx;
    }

    // #ifdef MP-BAIDU
    #swipe-left-right {
        width: 750upx;
        height :100%;
    }
    // #endif
</style>