// #ifdef H5
import jwx from './jweixin.js';
// #endif
export default {
    getLocation: function (success, fail) {
        if (!fail) {
            fail = function () {
                uni.showToast({
                    title: '请开启位置权限',
                    icon: 'none',
                    duration: 1000,
                    success: function () {
                        setTimeout(() => {
                            uni.navigateBack();
                        }, 1000);
                    }
                });
            }
        }
        // #ifdef MP
        uni.authorize({
            scope: 'scope.userLocation',
            success() {
                uni.getLocation({
                    type: 'wgs84',
                    isHighAccuracy: true,
                    success,
                    fail
                });
            }
        })
        // #endif
        // #ifdef H5
        jwx.getLocation({
            success,
            fail
        });
        // #endif
    }
}