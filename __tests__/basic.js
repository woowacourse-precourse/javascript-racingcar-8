test("기본테스트", () => {
  expect(2+2).toBe(4)
})

test("두번째테스트", () => {
  const object1 = {one : 1}
  expect(object1).toEqual({one : 1})
  expect(2+2).toBe(5)
})