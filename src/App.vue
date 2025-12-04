<script setup>
import { onMounted, ref } from 'vue'
import axios from 'axios'
import bwPowerSet from './scs.js'
// 定义props接收父组件传递的商品ID
const props = defineProps({
  id: {
    type: String,
    default: ''
  }
})
// 定义事件，用于向父组件发送选中的SKU对象
const emit = defineEmits(['update:sku'])
// 商品数据
const goods = ref({})
// 有效路径字典，存储所有有库存的规格组合
let pathMap = {}
// 获取商品数据
const getGoods = async () => {
  // 1135076  初始化就有无库存的规格
  // 1369155859933827074 更新之后有无库存项（蓝色-20cm-中国）
  const res = await axios.get(
    `http://pcapi-xiaotuxian-front-devtest.itheima.net/goods?id=${props.id}`,
  )
  goods.value = res.data.result
  pathMap = getPathMap(goods.value)
  console.log(pathMap)
  initDisabledState(goods.value.specs, pathMap)


}
onMounted(() => getGoods())

// 切换规格选项的选中状态
// item: 当前规格组
// val: 当前点击的规格选项
const changeSelectedStatus = (item, val) => {
  // 如果选项已禁用，直接返回
  if (val.disabled) return
  if (val.selected) {
    // 如果当前选项已选中，则取消选中
    val.selected = false
  } else {
    // 如果当前选项未选中，则先取消当前规格组所有选项的选中状态
    item.values.forEach((item) => {
      item.selected = false
    })
    // 然后选中当前选项
    val.selected = true
  }
  // 更新所有规格选项的禁用状态
  updateDisabledState(goods.value.specs, pathMap)
   const index = getSelectedValues(goods.value.specs).findIndex(item => item === undefined)
  if (index > -1) {
    console.log('找到了，信息不完整')
    emit('update:sku', {})
  } else {
    console.log('没有找到，信息完整，可以产出')
    // 获取sku对象
    const key = getSelectedValues(goods.value.specs).join('-')
    const skuIds = pathMap[key]
    console.log(skuIds)
    // 以skuId作为匹配项去goods.value.skus数组中找
     const skuObj = goods.value.skus.find(item => item.id === skuIds[0])
     console.log('sku对象为', skuObj)
     // 发送skuObj给父组件
     emit('update:sku', skuObj)
   }
}
//生成有校路径字典
const getPathMap = (goods) => {
  const pathMap = {}
  const effectiveSkus = goods.skus.filter((item) => item.inventory > 0)

  effectiveSkus.forEach(sku => {
   // 2.1 获取可选规格值数组
    const selectedValArr = sku.specs.map(val => val.valueName)
    // 2.2 获取可选值数组的子集
    const valueArrPowerSet = bwPowerSet(selectedValArr)
    // 3. 根据子集生成路径字典对象
    // 3.1 遍历子集 往pathMap中插入数据
    valueArrPowerSet.forEach(arr => {
      // 根据Arr得到字符串的key，约定使用-分割 ['蓝色'，'美国'] => '蓝色-美国'
      const key = arr.join('-')
      // 给pathMap设置数据
      if (pathMap[key]) {
        pathMap[key].push(sku.id)
      } else {
        pathMap[key] = [sku.id]
      }
    })
  })
  return pathMap
}

// 初始化规格选项的禁用状态
// specs: 商品规格数据
// pathMap: 有效路径字典
const initDisabledState = (specs, pathMap) => {
  // 遍历每个规格组
  specs.forEach(item => {
    // 遍历规格组中的每个选项
    item.values.forEach(val => {
      // 如果pathMap中没有当前规格值的路径，则禁用该选项
      val.disabled = !pathMap[val.name]
    })
  })
}

const getSelectedValues = (specs) => {
  const arr = []
  specs.forEach(item => {
    const selectedVal = item.values.find(item => item.selected)
    // 如果没有选中的选项，添加undefined到数组中占位
    arr.push(selectedVal ? selectedVal.name : undefined)
  })
  return arr
}

// 更新规格选项的禁用状态
// specs: 商品规格数据（包含所有规格组）
// pathMap: 有效路径字典（记录所有有库存的规格组合）
const updateDisabledState = (specs, pathMap) => {
  // 遍历每个规格组（如：颜色、尺寸、产地）
  specs.forEach((spec, index) => {
    // 获取当前用户已选中的所有规格值
    const selectedValues = getSelectedValues(specs)

    // 遍历当前规格组的所有选项
    spec.values.forEach(val => {
      // 如果当前选项已经被选中，跳过（不需要禁用自己）
      if (val.selected) return

      // 创建已选中值数组的副本（避免修改原始数据）
      const _seletedValues = [...selectedValues]

      // 在副本中，将当前规格组的位置替换为当前选项的名称
      // 模拟：如果用户选择了这个选项，会是什么情况
      _seletedValues[index] = val.name

      // 过滤掉undefined值（未选中的规格），并用"-"连接成路径字符串
      // 如：["蓝色", undefined, "中国"] → "蓝色-中国"
      const key = _seletedValues.filter(value => value).join('-')

      // 检查pathMap中是否存在该路径
      // 如果不存在 → 说明这个规格组合没有库存 → 禁用该选项
      // 如果存在 → 说明这个规格组合有库存 → 不禁用该选项
      val.disabled = !pathMap[key]
    })
  })
}
</script>

<template>
  <div class="goods-sku">
    <dl v-for="item in goods.specs" :key="item.id">
      <dt>{{ item.name }}</dt>
      <dd>
        <template v-for="val in item.values" :key="val.name">
          <!-- 图片类型规格 -->
          <img
            :class="{ selected: val.selected, disabled: val.disabled }"
            @click="changeSelectedStatus(item, val)"
            v-if="val.picture"
            :src="val.picture"
            :title="val.name"
          />
          <!-- 文字类型规格 -->
          <span
            v-else
            :class="{ selected: val.selected, disabled: val.disabled }"
            @click="changeSelectedStatus(item, val)"
            >{{ val.name }}</span
          >
        </template>
      </dd>
    </dl>
  </div>
</template>

<style scoped lang="scss">
// SKU规格选项的状态样式混合
@mixin sku-state-mixin {
  border: 1px solid #e4e4e4;
  margin-right: 10px;
  cursor: pointer;

  // 选中状态样式
  &.selected {
    border-color: #27ba9b;
  }

  // 禁用状态样式
  &.disabled {
    opacity: 0.6;
    border-style: dashed;
    cursor: not-allowed;
  }
}

// 商品规格容器样式
.goods-sku {
  padding-left: 10px;
  padding-top: 20px;

  // 单个规格组样式
  dl {
    display: flex;
    padding-bottom: 20px;
    align-items: center;

    // 规格组名称样式
    dt {
      width: 50px;
      color: #999;
    }

    // 规格组选项容器样式
    dd {
      flex: 1;
      color: #666;

      // 图片类型规格选项样式
      > img {
        width: 50px;
        height: 50px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }

      // 文字类型规格选项样式
      > span {
        display: inline-block;
        height: 30px;
        line-height: 28px;
        padding: 0 20px;
        margin-bottom: 4px;
        @include sku-state-mixin;
      }
    }
  }
}
</style>
