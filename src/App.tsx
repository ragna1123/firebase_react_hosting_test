import { useMemo, useState, type FormEvent } from 'react'
import './App.css'
import type { Gender, Profile, ProfileInput } from './types/profile'

const pageSize = 6
const genders: Gender[] = ['未回答', '男性', '女性', 'その他']

const emptyProfile: ProfileInput = {
  name: '',
  age: 20,
  gender: '未回答',
  bio: '',
}

const dummyProfiles: Profile[] = [
  {
    id: 'demo-01',
    name: '佐藤 花子',
    age: 29,
    gender: '女性',
    bio: '旅行と写真が好きです。週末は新しいカフェを探しながら街歩きをしています。',
  },
  {
    id: 'demo-02',
    name: '田中 太郎',
    age: 34,
    gender: '男性',
    bio: 'フロントエンド開発を中心に仕事をしています。React と Firebase を勉強中です。',
  },
  {
    id: 'demo-03',
    name: '鈴木 優',
    age: 22,
    gender: 'その他',
    bio: '音楽制作とデザインが趣味です。使いやすいUIを作ることに興味があります。',
  },
  {
    id: 'demo-04',
    name: '高橋 美咲',
    age: 27,
    gender: '女性',
    bio: '読書、料理、ランニングが好きです。最近は TypeScript を重点的に学んでいます。',
  },
  {
    id: 'demo-05',
    name: '伊藤 健',
    age: 41,
    gender: '男性',
    bio: 'チーム開発とプロジェクト管理が得意です。休日は家族とキャンプに行きます。',
  },
  {
    id: 'demo-06',
    name: '渡辺 葵',
    age: 25,
    gender: '女性',
    bio: 'UIデザインとイラスト制作が好きです。小さな改善を積み重ねるのが得意です。',
  },
  {
    id: 'demo-07',
    name: '山本 蓮',
    age: 31,
    gender: '男性',
    bio: 'バックエンド寄りのエンジニアです。最近はクラウドインフラに興味があります。',
  },
  {
    id: 'demo-08',
    name: '中村 結衣',
    age: 28,
    gender: '女性',
    bio: 'マーケティングと分析を担当しています。数字から改善点を見つけるのが好きです。',
  },
  {
    id: 'demo-09',
    name: '小林 翔',
    age: 36,
    gender: '男性',
    bio: '動画編集とガジェット収集が趣味です。新しいツールを試すのが好きです。',
  },
  {
    id: 'demo-10',
    name: '加藤 真央',
    age: 24,
    gender: '未回答',
    bio: '英語学習と映画鑑賞を続けています。海外ドラマの話なら長く話せます。',
  },
  {
    id: 'demo-11',
    name: '吉田 悠',
    age: 33,
    gender: '男性',
    bio: '品質管理とテスト設計をしています。壊れにくい仕組みづくりに関心があります。',
  },
  {
    id: 'demo-12',
    name: '山田 彩',
    age: 30,
    gender: '女性',
    bio: '人事と採用を担当しています。人の強みを見つけて伸ばすことが好きです。',
  },
  {
    id: 'demo-13',
    name: '松本 直樹',
    age: 45,
    gender: '男性',
    bio: '営業企画をしています。釣りと日本酒が好きで、地方出張も楽しんでいます。',
  },
  {
    id: 'demo-14',
    name: '井上 里奈',
    age: 26,
    gender: '女性',
    bio: 'カスタマーサポートを担当しています。丁寧でわかりやすい説明を心がけています。',
  },
  {
    id: 'demo-15',
    name: '木村 湊',
    age: 38,
    gender: 'その他',
    bio: 'プロダクト企画をしています。ユーザーの声から機能を考える時間が好きです。',
  },
  {
    id: 'demo-16',
    name: '林 ひかり',
    age: 23,
    gender: '女性',
    bio: '新卒でWeb開発を学んでいます。毎日少しずつできることを増やしています。',
  },
  {
    id: 'demo-17',
    name: '清水 大輔',
    age: 32,
    gender: '男性',
    bio: 'データ分析と自動化が得意です。面倒な作業を減らす仕組みを作るのが好きです。',
  },
  {
    id: 'demo-18',
    name: '森 七海',
    age: 29,
    gender: '女性',
    bio: '広報を担当しています。文章を書くこととイベント運営が好きです。',
  },
  {
    id: 'demo-19',
    name: '池田 陽介',
    age: 40,
    gender: '男性',
    bio: 'セキュリティと運用を見ています。安定して使えるサービス作りを大切にしています。',
  },
  {
    id: 'demo-20',
    name: '橋本 紬',
    age: 27,
    gender: '未回答',
    bio: 'アプリの使い勝手を考えるのが好きです。最近はアクセシビリティを勉強しています。',
  },
]

type ProfileFormProps = {
  form: ProfileInput
  submitLabel: string
  onCancel?: () => void
  onChange: (profile: ProfileInput) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function ProfileForm({
  form,
  submitLabel,
  onCancel,
  onChange,
  onSubmit,
}: ProfileFormProps) {
  return (
    <form className="profile-form" onSubmit={onSubmit}>
      <label>
        名前
        <input
          type="text"
          value={form.name}
          onChange={(event) => onChange({ ...form, name: event.target.value })}
          placeholder="山田 太郎"
          maxLength={40}
          required
        />
      </label>

      <div className="form-grid">
        <label>
          年齢
          <input
            type="number"
            min="0"
            max="120"
            value={form.age}
            onChange={(event) =>
              onChange({ ...form, age: Number(event.target.value) })
            }
            required
          />
        </label>

        <label>
          性別
          <select
            value={form.gender}
            onChange={(event) =>
              onChange({ ...form, gender: event.target.value as Gender })
            }
          >
            {genders.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label>
        自己紹介
        <textarea
          value={form.bio}
          onChange={(event) => onChange({ ...form, bio: event.target.value })}
          placeholder="好きなこと、得意なこと、ひとこと紹介など"
          rows={5}
          maxLength={240}
          required
        />
      </label>

      <div className="form-actions">
        <button type="submit" className="primary-button">
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="ghost-button" onClick={onCancel}>
            キャンセル
          </button>
        )}
      </div>
    </form>
  )
}

function App() {
  const [profiles, setProfiles] = useState<Profile[]>(dummyProfiles)
  const [addForm, setAddForm] = useState<ProfileInput>(emptyProfile)
  const [editForm, setEditForm] = useState<ProfileInput>(emptyProfile)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [message, setMessage] = useState('')

  const pageCount = Math.max(1, Math.ceil(profiles.length / pageSize))
  const visibleProfiles = useMemo(() => {
    const start = (page - 1) * pageSize
    return profiles.slice(start, start + pageSize)
  }, [page, profiles])

  const normalizeProfile = (profile: ProfileInput) => ({
    ...profile,
    name: profile.name.trim(),
    bio: profile.bio.trim(),
    age: Number(profile.age),
  })

  const validateProfile = (profile: ProfileInput) => {
    if (!profile.name.trim() || !profile.bio.trim()) {
      setMessage('名前と自己紹介を入力してください。')
      return false
    }

    return true
  }

  const openAddModal = () => {
    setAddForm(emptyProfile)
    setIsAddOpen(true)
    setMessage('')
  }

  const closeAddModal = () => {
    setIsAddOpen(false)
    setAddForm(emptyProfile)
  }

  const handleAddSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!validateProfile(addForm)) {
      return
    }

    const nextProfile = {
      id: crypto.randomUUID(),
      ...normalizeProfile(addForm),
    }

    setProfiles((currentProfiles) => [nextProfile, ...currentProfiles])
    closeAddModal()
    setPage(1)
    setMessage('追加しました。')
  }

  const startEdit = (profile: Profile) => {
    setEditingId(profile.id)
    setEditForm({
      name: profile.name,
      age: profile.age,
      gender: profile.gender,
      bio: profile.bio,
    })
    setMessage('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditForm(emptyProfile)
  }

  const handleUpdateSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!editingId || !validateProfile(editForm)) {
      return
    }

    setProfiles((currentProfiles) =>
      currentProfiles.map((currentProfile) =>
        currentProfile.id === editingId
          ? { id: editingId, ...normalizeProfile(editForm) }
          : currentProfile,
      ),
    )
    cancelEdit()
    setMessage('更新しました。')
  }

  const handleDelete = async (profile: Profile) => {
    const confirmed = window.confirm(`${profile.name} さんのカードを削除しますか？`)

    if (!confirmed) {
      return
    }

    const nextProfiles = profiles.filter(
      (currentProfile) => currentProfile.id !== profile.id,
    )

    setProfiles(nextProfiles)
    setPage((currentPage) =>
      Math.min(currentPage, Math.max(1, Math.ceil(nextProfiles.length / pageSize))),
    )
    setMessage('削除しました。')

    if (editingId === profile.id) {
      cancelEdit()
    }
  }

  const changePage = (nextPage: number) => {
    setPage(Math.min(Math.max(nextPage, 1), pageCount))
    cancelEdit()
  }

  return (
    <main className="app-shell">
      <section className="page-header" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Firestore Profiles</p>
          <h1 id="page-title">自己紹介カード管理</h1>
          <p className="notice">
            現在はダミーデータで動作しています。Firestore 接続前の画面確認用です。
          </p>
          {message && <p className="status-message">{message}</p>}
        </div>

        <button
          type="button"
          className="primary-button add-profile-button"
          onClick={openAddModal}
        >
          追加
        </button>
      </section>

      {isAddOpen && (
        <div className="modal-backdrop" role="presentation">
          <section
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-profile-title"
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow">New Profile</p>
                <h2 id="add-profile-title">カードを追加</h2>
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="追加フォームを閉じる"
                onClick={closeAddModal}
              >
                x
              </button>
            </div>

            <ProfileForm
              form={addForm}
              submitLabel="追加する"
              onChange={setAddForm}
              onCancel={closeAddModal}
              onSubmit={handleAddSubmit}
            />
          </section>
        </div>
      )}

      <section className="panel list-panel" aria-labelledby="list-title">
        <div className="list-header">
          <div>
            <p className="eyebrow">List</p>
            <h2 id="list-title">自己紹介カード</h2>
          </div>
          <span className="count-badge">{profiles.length}件</span>
        </div>

        {visibleProfiles.length > 0 ? (
          <div className="profile-list">
            {visibleProfiles.map((profile) => (
              <article className="profile-card" key={profile.id}>
                {editingId === profile.id ? (
                  <div className="inline-edit">
                    <div className="inline-edit-header">
                      <p className="eyebrow">Edit</p>
                      <h3>{profile.name}</h3>
                    </div>
                    <ProfileForm
                      form={editForm}
                      submitLabel="更新する"
                      onChange={setEditForm}
                      onCancel={cancelEdit}
                      onSubmit={handleUpdateSubmit}
                    />
                  </div>
                ) : (
                  <>
                    <div className="card-main">
                      <div>
                        <h3>{profile.name}</h3>
                        <p className="meta">
                          {profile.age}歳 / {profile.gender}
                        </p>
                      </div>
                      <p className="bio">{profile.bio}</p>
                    </div>

                    <div className="card-actions">
                      <button type="button" onClick={() => startEdit(profile)}>
                        編集
                      </button>
                      <button
                        type="button"
                        className="danger-button"
                        onClick={() => void handleDelete(profile)}
                      >
                        削除
                      </button>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">カードはまだありません。</p>
        )}

        <div className="pagination" aria-label="ページネーション">
          <button
            type="button"
            onClick={() => changePage(page - 1)}
            disabled={page === 1}
          >
            前へ
          </button>
          <span>
            {page} / {pageCount}
          </span>
          <button
            type="button"
            onClick={() => changePage(page + 1)}
            disabled={page === pageCount}
          >
            次へ
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
