<template>
    <view class="app-empty"
        :style="{ height: height + 'rpx', backgroundColor: backgroundColor, marginLeft: marginLeft + 'rpx', marginRight: marginRight + 'rpx', marginTop: marginTop + 'rpx', marginBottom: marginBottom + 'rpx' }">
    </view>
</template>

<script>
export default {
    name: "app-empty",
    props: {
        height: {
            type: Number,
            default() {
                return 10;
            }
        },
        backgroundColor: {
            type: String,
            default() {
                return `#ffffff`;
            }
        },
        marginLeft: {
            type: Number,
            default() {
                return 0;
            }
        },
        marginRight: {
            type: Number,
            default() {
                return 0;
            }
        },
        marginTop: {
            type: Number,
            default() {
                return 0;
            }
        },
        marginBottom: {
            type: Number,
            default() {
                return 0;
            }
        },

    }
}
</script>

<style scoped lang="scss">
.app-empty {
    //width: 100%;
    display: block;
}
</style>