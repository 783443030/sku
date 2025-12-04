// 生成集合的幂集（所有可能的子集）
// 用于SKU规格组合生成，返回所有可能的规格组合子集
// @param {Array} originalSet - 原始集合（如['蓝色', '红色', '绿色']）
// @returns {Array} - 幂集数组（包含所有可能的子集）
export default function bwPowerSet (originalSet) {
  // 存储所有子集的结果数组
  const subSets = []

  // 计算可能的组合数量：2^n（n为原始集合的长度）
  // 因为每个元素都有两种选择：包含或不包含
  const numberOfCombinations = 2 ** originalSet.length

  // 使用二进制掩码生成所有可能的子集
  // 从0到2^n-1的每个数字的二进制表示都对应一个子集
  // 例如：0b010 表示包含索引为1的元素，不包含其他元素
  for (let combinationIndex = 0; combinationIndex < numberOfCombinations; combinationIndex += 1) {
    // 当前子集
    const subSet = []

    // 检查原始集合中的每个元素是否应该包含在当前子集中
    for (let setElementIndex = 0; setElementIndex < originalSet.length; setElementIndex += 1) {
      // 使用位运算判断是否包含当前元素
      // combinationIndex & (1 << setElementIndex) 检查第setElementIndex位是否为1
      if (combinationIndex & (1 << setElementIndex)) {
        // 如果为1，则将当前元素添加到子集
        subSet.push(originalSet[setElementIndex])
      }
    }

    // 将当前子集添加到结果数组
    subSets.push(subSet)
  }

  // 返回所有子集的幂集
  return subSets
}
