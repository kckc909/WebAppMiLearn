# Course Bulk Import Schema

Schema để import hàng loạt khóa học với cấu trúc đầy đủ bao gồm sections, lessons, và content blocks.

## Cấu trúc JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Course Bulk Import Schema",
  "description": "Schema for bulk importing courses with complete structure"
}
```

## Ví dụ Course đầy đủ

```json
{
  "title": "Lập trình Web từ cơ bản đến nâng cao",
  "instructor_id": 1,
  "category_id": 1,
  "short_description": "Khóa học toàn diện về lập trình web, từ HTML/CSS cơ bản đến React và Node.js nâng cao",
  "description": "<h2>Giới thiệu khóa học</h2><p>Khóa học này sẽ giúp bạn nắm vững các kiến thức từ cơ bản đến nâng cao về lập trình web.</p>",
  "level": "BEGINNER",
  "language": "Vietnamese",
  "price": 499000,
  "discount_price": 299000,
  "thumbnail_url": "courses/thumbnails/web-dev-course.jpg",
  "allow_preview": false,
  "requirements": [
    "Kiến thức cơ bản về máy tính",
    "Đam mê học lập trình",
    "Có máy tính cá nhân"
  ],
  "what_you_will_learn": [
    "Xây dựng website hoàn chỉnh với HTML, CSS, JavaScript",
    "Sử dụng React để tạo ứng dụng web hiện đại",
    "Phát triển API với Node.js và Express",
    "Làm việc với database MongoDB"
  ],
  "is_ai_generated": false,
  "sections": [
    {
      "title": "Chương 1: Giới thiệu về HTML & CSS",
      "order_index": 0,
      "description": "Trong chương này, bạn sẽ học các khái niệm cơ bản về HTML và CSS",
      "lessons": [
        {
          "title": "Bài 1: HTML cơ bản",
          "order_index": 0,
          "lesson_type": "THEORY",
          "layout_preset": "video-focused",
          "allow_preview": true,
          "blocks": [
            {
              "id": "block_1704067200000",
              "type": "heading",
              "order": 0,
              "content": {
                "text": "HTML là gì?",
                "level": 2
              }
            },
            {
              "id": "block_1704067200001",
              "type": "text",
              "order": 1,
              "content": {
                "text": "<p>HTML (HyperText Markup Language) là ngôn ngữ đánh dấu siêu văn bản được sử dụng để tạo cấu trúc cho trang web.</p>",
                "format": "html"
              }
            },
            {
              "id": "block_1704067200002",
              "type": "video",
              "order": 2,
              "content": {
                "url": "lessons/videos/1/intro-html.mp4",
                "thumbnail": "lessons/videos/1/intro-html-thumb.jpg",
                "duration": 600,
                "caption": "Video giới thiệu về HTML"
              }
            },
            {
              "id": "block_1704067200003",
              "type": "code",
              "order": 3,
              "content": {
                "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>This is my first HTML page.</p>\n</body>\n</html>",
                "language": "html",
                "filename": "index.html",
                "showLineNumbers": true,
                "highlightLines": [6, 7]
              }
            },
            {
              "id": "block_1704067200004",
              "type": "list",
              "order": 4,
              "content": {
                "items": [
                  "HTML định nghĩa cấu trúc trang web",
                  "CSS định nghĩa giao diện",
                  "JavaScript thêm tính tương tác"
                ],
                "ordered": false
              }
            },
            {
              "id": "block_1704067200005",
              "type": "quiz",
              "order": 5,
              "content": {
                "question": "HTML là viết tắt của gì?",
                "options": [
                  "HyperText Markup Language",
                  "High Tech Modern Language",
                  "Home Tool Markup Language",
                  "Hyperlinks and Text Markup Language"
                ],
                "correctAnswer": 0,
                "explanation": "HTML là viết tắt của HyperText Markup Language, ngôn ngữ đánh dấu siêu văn bản"
              }
            },
            {
              "id": "block_1704067200006",
              "type": "file",
              "order": 6,
              "content": {
                "url": "lessons/files/html-cheatsheet.pdf",
                "filename": "HTML Cheatsheet.pdf",
                "filesize": 1048576,
                "filetype": "application/pdf"
              }
            },
            {
              "id": "block_1704067200007",
              "type": "divider",
              "order": 7,
              "content": {
                "style": "solid"
              }
            }
          ]
        },
        {
          "title": "Bài 2: Thực hành HTML",
          "order_index": 1,
          "lesson_type": "PRACTICE",
          "layout_preset": "default",
          "allow_preview": false,
          "lesson_config": {
            "language": "html",
            "starterCode": "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <!-- Viết code của bạn ở đây -->\n</body>\n</html>",
            "solution": "<!DOCTYPE html>\n<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n  <p>This is a paragraph.</p>\n  <ul>\n    <li>Item 1</li>\n    <li>Item 2</li>\n  </ul>\n</body>\n</html>",
            "testCases": [
              {
                "input": "Check for h1 tag",
                "expectedOutput": "h1 tag exists",
                "description": "Kiểm tra có thẻ h1"
              },
              {
                "input": "Check for p tag",
                "expectedOutput": "p tag exists",
                "description": "Kiểm tra có thẻ p"
              }
            ],
            "hints": [
              "Sử dụng thẻ <h1> cho tiêu đề chính",
              "Sử dụng thẻ <p> cho đoạn văn",
              "Sử dụng <ul> và <li> cho danh sách"
            ]
          }
        },
        {
          "title": "Bài 3: Kiểm tra HTML",
          "order_index": 2,
          "lesson_type": "EXAM",
          "layout_preset": "default",
          "allow_preview": false,
          "lesson_config": {
            "duration": 30,
            "passingScore": 70,
            "maxAttempts": 3,
            "shuffleQuestions": true,
            "showResults": true
          },
          "exam": {
            "config": {
              "duration": 30,
              "passingScore": 70,
              "maxAttempts": 3,
              "shuffleQuestions": true,
              "showResults": true
            },
            "is_ai_generated": false,
            "questions": [
              {
                "question_type": "multiple_choice",
                "content": "Thẻ HTML nào được sử dụng để tạo tiêu đề lớn nhất?",
                "answers_data": {
                  "options": [
                    "<h1>",
                    "<h6>",
                    "<heading>",
                    "<head>"
                  ],
                  "correctAnswer": 0,
                  "points": 10,
                  "explanation": "<h1> là thẻ tiêu đề lớn nhất trong HTML, từ h1 đến h6 theo thứ tự giảm dần"
                }
              },
              {
                "question_type": "true_false",
                "content": "HTML là một ngôn ngữ lập trình",
                "answers_data": {
                  "correctAnswer": false,
                  "points": 5,
                  "explanation": "HTML là ngôn ngữ đánh dấu (markup language), không phải ngôn ngữ lập trình"
                }
              },
              {
                "question_type": "multiple_choice",
                "content": "Thẻ nào dùng để tạo đoạn văn?",
                "answers_data": {
                  "options": [
                    "<p>",
                    "<paragraph>",
                    "<text>",
                    "<div>"
                  ],
                  "correctAnswer": 0,
                  "points": 10,
                  "explanation": "Thẻ <p> (paragraph) được sử dụng để tạo đoạn văn trong HTML"
                }
              }
            ]
          }
        }
      ]
    },
    {
      "title": "Chương 2: CSS Styling",
      "order_index": 1,
      "description": "Học cách tạo giao diện đẹp với CSS",
      "lessons": [
        {
          "title": "Bài 4: CSS cơ bản",
          "order_index": 0,
          "lesson_type": "THEORY",
          "layout_preset": "split-view",
          "allow_preview": false,
          "blocks": [
            {
              "id": "block_1704067300000",
              "type": "heading",
              "order": 0,
              "content": {
                "text": "CSS là gì?",
                "level": 2
              }
            },
            {
              "id": "block_1704067300001",
              "type": "text",
              "order": 1,
              "content": {
                "text": "<p>CSS (Cascading Style Sheets) là ngôn ngữ được sử dụng để định nghĩa giao diện cho trang web.</p>",
                "format": "html"
              }
            },
            {
              "id": "block_1704067300002",
              "type": "image",
              "order": 2,
              "content": {
                "url": "lessons/images/css-box-model.png",
                "alt": "CSS Box Model",
                "caption": "Mô hình hộp CSS",
                "width": 800,
                "height": 600
              }
            },
            {
              "id": "block_1704067300003",
              "type": "code",
              "order": 3,
              "content": {
                "code": "/* CSS Selector */\nh1 {\n  color: blue;\n  font-size: 24px;\n  text-align: center;\n}\n\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}",
                "language": "css",
                "filename": "styles.css",
                "showLineNumbers": true
              }
            }
          ]
        }
      ]
    }
  ]
}
```

## Các loại Block được hỗ trợ

### 1. Text Block
```json
{
  "id": "block_xxx",
  "type": "text",
  "order": 0,
  "content": {
    "text": "<p>Nội dung văn bản</p>",
    "format": "html"
  }
}
```

### 2. Video Block
```json
{
  "id": "block_xxx",
  "type": "video",
  "order": 1,
  "content": {
    "url": "lessons/videos/1/video.mp4",
    "thumbnail": "lessons/videos/1/thumb.jpg",
    "duration": 600,
    "caption": "Video caption"
  }
}
```

### 3. Image Block
```json
{
  "id": "block_xxx",
  "type": "image",
  "order": 2,
  "content": {
    "url": "lessons/images/image.png",
    "alt": "Alt text",
    "caption": "Image caption",
    "width": 800,
    "height": 600
  }
}
```

### 4. Code Block
```json
{
  "id": "block_xxx",
  "type": "code",
  "order": 3,
  "content": {
    "code": "console.log('Hello World');",
    "language": "javascript",
    "filename": "app.js",
    "showLineNumbers": true,
    "highlightLines": [1]
  }
}
```

### 5. Quiz Block
```json
{
  "id": "block_xxx",
  "type": "quiz",
  "order": 4,
  "content": {
    "question": "Câu hỏi?",
    "options": ["A", "B", "C", "D"],
    "correctAnswer": 0,
    "explanation": "Giải thích"
  }
}
```

### 6. File Block
```json
{
  "id": "block_xxx",
  "type": "file",
  "order": 5,
  "content": {
    "url": "lessons/files/document.pdf",
    "filename": "Document.pdf",
    "filesize": 1048576,
    "filetype": "application/pdf"
  }
}
```

### 7. Heading Block
```json
{
  "id": "block_xxx",
  "type": "heading",
  "order": 6,
  "content": {
    "text": "Tiêu đề",
    "level": 2
  }
}
```

### 8. List Block
```json
{
  "id": "block_xxx",
  "type": "list",
  "order": 7,
  "content": {
    "items": ["Item 1", "Item 2", "Item 3"],
    "ordered": false
  }
}
```

### 9. Divider Block
```json
{
  "id": "block_xxx",
  "type": "divider",
  "order": 8,
  "content": {
    "style": "solid"
  }
}
```

## Các loại Lesson

### 1. THEORY Lesson
- Sử dụng `blocks` array để chứa nội dung
- Hỗ trợ tất cả các loại block

### 2. PRACTICE Lesson
- Sử dụng `lesson_config` với cấu trúc PracticeConfig
- Bao gồm: language, starterCode, solution, testCases, hints

### 3. EXAM Lesson
- Sử dụng `lesson_config` với cấu trúc ExamConfig
- Sử dụng `exam` object chứa questions
- Hỗ trợ các loại câu hỏi: multiple_choice, true_false, short_answer, essay

## Enum Values

### Level
- `ALL_LEVELS`
- `BEGINNER`
- `INTERMEDIATE`
- `ADVANCED`

### Lesson Type
- `THEORY`
- `PRACTICE`
- `EXAM`

### Layout Preset
- `default`
- `video-focused`
- `text-focused`
- `split-view`

### Question Type
- `multiple_choice`
- `true_false`
- `short_answer`
- `essay`

## Lưu ý khi import

1. **instructor_id** phải tồn tại trong database
2. **category_id** phải tồn tại hoặc để null
3. **order_index** phải unique trong cùng parent (section trong course, lesson trong section)
4. **Block IDs** phải unique trong lesson
5. **File URLs** phải là đường dẫn hợp lệ hoặc đã upload trước
6. **Exam questions** phải có ít nhất 1 câu hỏi
7. **Practice testCases** nên có ít nhất 2-3 test cases

## API Endpoint để import

```
POST /api/courses/bulk-import
Content-Type: application/json

Body: Course JSON như trên
```

Response:
```json
{
  "success": true,
  "message": "Course imported successfully",
  "data": {
    "course_id": 123,
    "sections_created": 2,
    "lessons_created": 4,
    "blocks_created": 15
  }
}
```
