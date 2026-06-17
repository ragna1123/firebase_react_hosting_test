export type Gender = '男性' | '女性' | 'その他' | '未回答'

export type Profile = {
  id: string
  name: string
  age: number
  gender: Gender
  bio: string
}

export type ProfileInput = Omit<Profile, 'id'>
