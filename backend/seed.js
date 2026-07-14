import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Problem from './models/Problem.js';

dotenv.config();

const problems = [
  {
    title: 'Two Sum',
    slug: 'two-sum',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return *indices of the two numbers such that they add up to \`target\`*.

You may assume that each input would have ***exactly* one solution**, and you may not use the *same* element twice.

You can return the answer in any order.

### Example 1:
**Input:** nums = [2,7,11,15], target = 9
**Output:** [0,1]
**Explanation:** Because nums[0] + nums[1] == 9, we return [0, 1].

### Example 2:
**Input:** nums = [3,2,4], target = 6
**Output:** [1,2]

### Example 3:
**Input:** nums = [3,3], target = 6
**Output:** [0,1]`,
    difficulty: 'Easy',
    category: 'Arrays',
    inputFormat: 'nums: number[], target: number',
    outputFormat: 'number[]',
    constraints: '2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists.',
    sampleTestCases: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].'
      }
    ],
    testCases: [
      {
        input: '[[2,7,11,15], 9]',
        output: '[0,1]'
      },
      {
        input: '[[3,2,4], 6]',
        output: '[1,2]'
      },
      {
        input: '[[3,3], 6]',
        output: '[0,1]'
      },
      {
        input: '[[-1,-2,-3,-4,-5], -8]',
        output: '[2,4]'
      }
    ],
    templateCode: [
      {
        language: 'javascript',
        code: `function twoSum(nums, target) {
    // Write your code here
    
};`,
        functionName: 'twoSum'
      },
      {
        language: 'python',
        code: `def twoSum(nums, target):
    # Write your code here
    pass`,
        functionName: 'twoSum'
      },
      {
        language: 'cpp',
        code: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        
    }
};`,
        functionName: 'twoSum'
      }
    ]
  },
  {
    title: 'Palindrome Number',
    slug: 'palindrome-number',
    description: `Given an integer \`x\`, return \`true\` *if \`x\` is a **palindrome**, and \`false\` otherwise*.

An integer is a **palindrome** when it reads the same forward and backward. For example, \`121\` is a palindrome while \`123\` is not.

### Example 1:
**Input:** x = 121
**Output:** true
**Explanation:** 121 reads as 121 from left to right and from right to left.

### Example 2:
**Input:** x = -121
**Output:** false
**Explanation:** From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome.

### Example 3:
**Input:** x = 10
**Output:** false
**Explanation:** Reads 01 from right to left. Therefore it is not a palindrome.`,
    difficulty: 'Easy',
    category: 'Math',
    inputFormat: 'x: number',
    outputFormat: 'boolean',
    constraints: '-2^31 <= x <= 2^31 - 1',
    sampleTestCases: [
      {
        input: 'x = 121',
        output: 'true',
        explanation: '121 reads as 121 from left to right and from right to left.'
      },
      {
        input: 'x = -121',
        output: 'false'
      }
    ],
    testCases: [
      {
        input: '[121]',
        output: 'true'
      },
      {
        input: '[-121]',
        output: 'false'
      },
      {
        input: '[10]',
        output: 'false'
      },
      {
        input: '[1221]',
        output: 'true'
      },
      {
        input: '[0]',
        output: 'true'
      }
    ],
    templateCode: [
      {
        language: 'javascript',
        code: `function isPalindrome(x) {
    // Write your code here
    
};`,
        functionName: 'isPalindrome'
      },
      {
        language: 'python',
        code: `def isPalindrome(x):
    # Write your code here
    pass`,
        functionName: 'isPalindrome'
      }
    ]
  },
  {
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

### Example 1:
**Input:** s = "()"
**Output:** true

### Example 2:
**Input:** s = "()[]{}"
**Output:** true

### Example 3:
**Input:** s = "(]"
**Output:** false`,
    difficulty: 'Easy',
    category: 'Stack',
    inputFormat: 's: string',
    outputFormat: 'boolean',
    constraints: '1 <= s.length <= 10^4\ns consists of parentheses only \'()[]{}\'.',
    sampleTestCases: [
      {
        input: 's = "()"',
        output: 'true'
      },
      {
        input: 's = "()[]{}"',
        output: 'true'
      },
      {
        input: 's = "(]"',
        output: 'false'
      }
    ],
    testCases: [
      {
        input: '["()"]',
        output: 'true'
      },
      {
        input: '["()[]{}"]',
        output: 'true'
      },
      {
        input: '["(]"]',
        output: 'false'
      },
      {
        input: '["([)]"]',
        output: 'false'
      },
      {
        input: '["{[]}"]',
        output: 'true'
      }
    ],
    templateCode: [
      {
        language: 'javascript',
        code: `function isValid(s) {
    // Write your code here
    
};`,
        functionName: 'isValid'
      },
      {
        language: 'python',
        code: `def isValid(s):
    # Write your code here
    pass`,
        functionName: 'isValid'
      }
    ]
  },
  {
    title: 'Reverse String',
    slug: 'reverse-string',
    description: `Write a function that reverses a string. The input string is given as an array of characters \`s\`.

You must do this by modifying the input array in-place with O(1) extra memory.

*Note: For Javascript evaluation, return the array from the function so we can verify the output.*

### Example 1:
**Input:** s = ["h","e","l","l","o"]
**Output:** ["o","l","l","e","h"]

### Example 2:
**Input:** s = ["H","a","n","n","a","h"]
**Output:** ["h","a","n","n","a","H"]`,
    difficulty: 'Easy',
    category: 'Strings',
    inputFormat: 's: string[]',
    outputFormat: 'string[]',
    constraints: '1 <= s.length <= 10^5\ns[i] is a printable ascii character.',
    sampleTestCases: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]'
      }
    ],
    testCases: [
      {
        input: '[["h","e","l","l","o"]]',
        output: '["o","l","l","e","h"]'
      },
      {
        input: '[["H","a","n","n","a","h"]]',
        output: '["h","a","n","n","a","H"]'
      }
    ],
    templateCode: [
      {
        language: 'javascript',
        code: `function reverseString(s) {
    // Write your code here (return the modified array s)
    
};`,
        functionName: 'reverseString'
      }
    ]
  },
  {
    title: 'Fibonacci Number',
    slug: 'fibonacci-number',
    description: `The **Fibonacci numbers**, commonly denoted \`F(n)\` form a sequence, called the **Fibonacci sequence**, such that each number is the sum of the two preceding ones, starting from \`0\` and \`1\`. That is:
- F(0) = 0, F(1) = 1
- F(n) = F(n - 1) + F(n - 2), for n > 1.

Given \`n\`, calculate \`F(n)\`.

### Example 1:
**Input:** n = 2
**Output:** 1
**Explanation:** F(2) = F(1) + F(0) = 1 + 0 = 1.

### Example 2:
**Input:** n = 3
**Output:** 2

### Example 3:
**Input:** n = 4
**Output:** 3`,
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    inputFormat: 'n: number',
    outputFormat: 'number',
    constraints: '0 <= n <= 30',
    sampleTestCases: [
      {
        input: 'n = 2',
        output: '1'
      },
      {
        input: 'n = 3',
        output: '2'
      }
    ],
    testCases: [
      {
        input: '[0]',
        output: '0'
      },
      {
        input: '[1]',
        output: '1'
      },
      {
        input: '[2]',
        output: '1'
      },
      {
        input: '[3]',
        output: '2'
      },
      {
        input: '[4]',
        output: '3'
      },
      {
        input: '[10]',
        output: '55'
      }
    ],
    templateCode: [
      {
        language: 'javascript',
        code: `function fib(n) {
    // Write your code here
    
};`,
        functionName: 'fib'
      }
    ]
  }
];

async function seed() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/leetcode_clone';
  console.log(`Connecting to MongoDB at ${mongoUri}...`);
  
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to database.');

    await Problem.deleteMany({});
    console.log('Cleared existing problems.');

    const createdProblems = await Problem.insertMany(problems);
    console.log(`Successfully seeded ${createdProblems.length} problems.`);

    await mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
