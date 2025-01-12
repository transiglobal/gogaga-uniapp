<template>
    <scroll-view scroll-y class="app-category-list"
        :style="{ height: `${noSetHeight}` ? `${noSetHeight}` : `${setHeight}`, backgroundColor: theme.secondary_text }">
        <view class="app-item dir-left-nowrap" v-for="(item, index) in list" :key="index" @click="active(item, index)">
            <view class="app-border"
                :style="{ 'background-color': item.active === true ? theme.background : inactiveBackground }">
            </view>

            <!-- 'background-color': item.active === true ? activeBackground : inactiveBackground -->
            <view class="app-text" :style="{ 'color': item.active === true ? theme.color : theme.main_text }"
                :class="[lastIndex == index && mode == 'border' ? 'last' : '', nextIndex == index && mode == 'border' ? 'next' : '']">
                {{ item.name }}</view>
        </view>
    </scroll-view>
</template>

<script>

export default {
    name: 'app-category-list',
    props: {
        list: {
            type: Array,
            default() {
                return [];
            }
        },
        windowHeight: {
            type: Number,
            default() {
                return 0
            }
        },
        windowWidth: {
            type: Number,
            default() {
                return 0
            }
        },
        botHeight: {
            type: Number,
            default() {
                return 0
            }
        },
        activeBackground: {
            type: String,
            default() {
                return "#ffffff"
            }
        },
        inactiveBackground: {
            type: String,
            default() {
                return "#f7f7f7"
            }
        },
        mode: {
            type: String
        },
        noSetHeight: {
            type: String
        },
        theme: Object
    },
    data() {
        return {
            lastIndex: -1,
            nextIndex: 1
        }
    },
    methods: {
        active(item, index) {
            this.lastIndex = index - 1;
            this.nextIndex = index + 1;
            this.$emit('click', {
                item, index
            });
        }
    },
    computed: {
        setHeight() {
            //console.log('theme', this.theme);
            let bottom = 0;
            if (this.$parent && this.$parent.$parent && this.$parent.$parent.$children[0].tabbarbool) {
                bottom = this.botHeight;
            }
            return (this.windowHeight * (750 / this.windowWidth)) - bottom - 88 + 'rpx';
        }
    }
}
</script>

<style lang="scss">
.app-border {
    width: #{8rpx};
    height: #{106rpx};
    background-color: #f7f7f7;
}

.app-category-list {
    width: #{204rpx};
}

.app-item {
    width: #{204rpx};
    height: #{106rpx};
    //background-color: #f7f7f7;
}

.app-text {
    //background-color: #f7f7f7;
    width: #{196rpx};
    height: #{106rpx};
    line-height: #{106rpx};
    text-align: center;
    font-size: #{28rpx};
    color: #666666;
    word-break: break-all;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;

    &.last {
        border-bottom-right-radius: #{20rpx};
    }

    &.next {
        border-top-right-radius: #{20rpx};
    }
}
</style>