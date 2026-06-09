const fs = require('fs')
const path = require('path')

const DATA_DIR = path.join(__dirname, '..', 'data')

function ensureDataFile(filename, defaultData = []) {
  const filePath = path.join(DATA_DIR, filename)
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2), 'utf-8')
  }
  return filePath
}

function readCollection(filename) {
  const filePath = ensureDataFile(filename)
  try {
    const data = fs.readFileSync(filePath, 'utf-8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

function writeCollection(filename, data) {
  const filePath = ensureDataFile(filename)
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8')
}

function findById(filename, id) {
  const collection = readCollection(filename)
  return collection.find(item => item.id === id) || null
}

function findByField(filename, field, value) {
  const collection = readCollection(filename)
  return collection.filter(item => item[field] === value)
}

function findOneByField(filename, field, value) {
  const collection = readCollection(filename)
  return collection.find(item => item[field] === value) || null
}

function findOneByFields(filename, query) {
  const collection = readCollection(filename)
  return collection.find(item => {
    return Object.keys(query).every(key => item[key] === query[key])
  }) || null
}

function insert(filename, record) {
  const collection = readCollection(filename)
  collection.push(record)
  writeCollection(filename, collection)
  return record
}

function updateById(filename, id, updates) {
  const collection = readCollection(filename)
  const index = collection.findIndex(item => item.id === id)
  if (index === -1) return null
  collection[index] = { ...collection[index], ...updates, updatedAt: new Date().toISOString() }
  writeCollection(filename, collection)
  return collection[index]
}

function updateByFields(filename, query, updates) {
  const collection = readCollection(filename)
  const index = collection.findIndex(item => {
    return Object.keys(query).every(key => item[key] === query[key])
  })
  if (index === -1) return null
  collection[index] = { ...collection[index], ...updates, updatedAt: new Date().toISOString() }
  writeCollection(filename, collection)
  return collection[index]
}

function countByField(filename, field, value) {
  const collection = readCollection(filename)
  return collection.filter(item => item[field] === value).length
}

function querySorted(filename, field, value, sortField = 'createdAt', order = 'desc') {
  const collection = readCollection(filename)
  return collection
    .filter(item => item[field] === value)
    .sort((a, b) => order === 'desc'
      ? new Date(b[sortField]) - new Date(a[sortField])
      : new Date(a[sortField]) - new Date(b[sortField])
    )
}

function queryRecent(filename, userId, days = 7) {
  const collection = readCollection(filename)
  const now = new Date()
  const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)
  return collection
    .filter(item => {
      if (item.userId !== userId) return false
      const d = new Date(item.recordDate)
      return d >= cutoff && d <= now
    })
    .sort((a, b) => new Date(b.recordDate) - new Date(a.recordDate))
}

module.exports = {
  readCollection,
  writeCollection,
  findById,
  findByField,
  findOneByField,
  findOneByFields,
  insert,
  updateById,
  updateByFields,
  countByField,
  querySorted,
  queryRecent,
  ensureDataFile
}
